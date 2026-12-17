"""
Megan Soft website — Python backend (FastAPI).

What it does
  POST /api/contact   Validates a contact-form enquiry, blocks spam, saves it to a
                      SQLite database and (optionally) emails the sales team.
  GET  /api/messages  Lists saved enquiries (needs the ADMIN_TOKEN header).
  GET  /api/health    Health check for the hosting platform.
  /                   Serves the built React site (frontend/dist), so one server
                      can host the whole website.

Run locally
  pip install -r requirements.txt
  uvicorn main:app --reload --port 8000

Settings (environment variables, all optional)
  ALLOWED_ORIGINS   Comma-separated sites allowed to call the API (e.g. the GitHub Pages URL)
  ADMIN_TOKEN       Secret needed to read /api/messages
  SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, NOTIFY_EMAIL
                    If set, each new enquiry is emailed to NOTIFY_EMAIL
"""

from __future__ import annotations

import os
import re
import secrets
import smtplib
import sqlite3
import time
from collections import defaultdict, deque
from contextlib import closing
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("DB_PATH", BASE_DIR / "data" / "messages.db"))
DIST_DIR = BASE_DIR.parent / "frontend" / "dist"

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")

app = FastAPI(title="Megan Soft API", version="1.0.0")

origins = [o.strip() for o in os.getenv("ALLOWED_ORIGINS", "http://localhost:5174").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-Admin-Token"],
)


# ---------- Database ----------
def init_db() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(DB_PATH)) as db:
        db.execute(
            """CREATE TABLE IF NOT EXISTS messages (
                   id INTEGER PRIMARY KEY AUTOINCREMENT,
                   reference TEXT UNIQUE NOT NULL,
                   created_at TEXT NOT NULL,
                   name TEXT NOT NULL,
                   email TEXT NOT NULL,
                   phone TEXT,
                   subject TEXT,
                   message TEXT NOT NULL,
                   topics TEXT,
                   timeline TEXT
               )"""
        )
        db.commit()


init_db()


# ---------- Request model + validation ----------
class ContactIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(max_length=200)
    phone: str = Field(default="", max_length=40)
    subject: str = Field(default="", max_length=200)
    message: str = Field(min_length=10, max_length=2000)
    topics: list[str] = Field(default_factory=list, max_length=10)
    timeline: str = Field(default="", max_length=60)
    website: str = ""  # honeypot field: humans never fill it in

    @field_validator("name", "subject", "message", "phone", "timeline")
    @classmethod
    def strip(cls, v: str) -> str:
        return v.strip()

    @field_validator("email")
    @classmethod
    def valid_email(cls, v: str) -> str:
        v = v.strip().lower()
        if not EMAIL_RE.match(v):
            raise ValueError("Please enter a valid business email.")
        return v

    @field_validator("phone")
    @classmethod
    def valid_phone(cls, v: str) -> str:
        if v and not re.fullmatch(r"[0-9+()\-.\s]{6,40}", v):
            raise ValueError("Please enter a valid phone number.")
        return v


# ---------- Simple rate limit: 5 enquiries per IP per 10 minutes ----------
_hits: dict[str, deque] = defaultdict(deque)


def rate_limited(ip: str, limit: int = 5, window: int = 600) -> bool:
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > window:
        q.popleft()
    if len(q) >= limit:
        return True
    q.append(now)
    return False


# ---------- Optional email notification ----------
def notify_team(row: dict) -> None:
    host, to = os.getenv("SMTP_HOST"), os.getenv("NOTIFY_EMAIL")
    if not host or not to:
        return
    msg = EmailMessage()
    msg["Subject"] = f"New website enquiry {row['reference']}: {row['subject'] or row['name']}"
    msg["From"] = os.getenv("SMTP_USER", to)
    msg["To"] = to
    msg["Reply-To"] = row["email"]
    msg.set_content(
        "\n".join(
            [
                f"Reference: {row['reference']}",
                f"Name:      {row['name']}",
                f"Email:     {row['email']}",
                f"Phone:     {row['phone'] or '-'}",
                f"Topics:    {row['topics'] or '-'}",
                f"Timeline:  {row['timeline'] or '-'}",
                "",
                row["message"],
            ]
        )
    )
    try:
        with smtplib.SMTP(host, int(os.getenv("SMTP_PORT", "587")), timeout=15) as s:
            s.starttls()
            if os.getenv("SMTP_USER"):
                s.login(os.getenv("SMTP_USER"), os.getenv("SMTP_PASSWORD", ""))
            s.send_message(msg)
    except Exception as exc:  # never fail the visitor's request because email is down
        print(f"[notify] email failed: {exc}")


# ---------- Routes ----------
@app.get("/api/health")
def health() -> dict:
    return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}


@app.post("/api/contact", status_code=201)
def create_contact(body: ContactIn, request: Request, background: BackgroundTasks) -> dict:
    ip = request.client.host if request.client else "unknown"
    if rate_limited(ip):
        raise HTTPException(429, "Too many messages. Please try again in a few minutes.")

    reference = "MS-" + datetime.now(timezone.utc).strftime("%y%m%d") + "-" + secrets.token_hex(2).upper()
    if body.website:  # spam bot filled the hidden field: pretend success, store nothing
        return {"ok": True, "reference": reference}

    row = {
        "reference": reference,
        "created_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "name": body.name,
        "email": body.email,
        "phone": body.phone,
        "subject": body.subject,
        "message": body.message,
        "topics": ", ".join(t.strip()[:60] for t in body.topics),
        "timeline": body.timeline,
    }
    with closing(sqlite3.connect(DB_PATH)) as db:
        db.execute(
            "INSERT INTO messages (reference, created_at, name, email, phone, subject, message, topics, timeline) "
            "VALUES (:reference, :created_at, :name, :email, :phone, :subject, :message, :topics, :timeline)",
            row,
        )
        db.commit()
    background.add_task(notify_team, row)
    return {"ok": True, "reference": reference}


@app.get("/api/messages")
def list_messages(x_admin_token: str = Header(default="")) -> list[dict]:
    token = os.getenv("ADMIN_TOKEN")
    if not token or not secrets.compare_digest(x_admin_token, token):
        raise HTTPException(401, "Admin token required.")
    with closing(sqlite3.connect(DB_PATH)) as db:
        db.row_factory = sqlite3.Row
        rows = db.execute("SELECT * FROM messages ORDER BY id DESC LIMIT 200").fetchall()
    return [dict(r) for r in rows]


# ---------- Serve the built React site (single-server deployment) ----------
if DIST_DIR.exists():
    app.mount("/assets", StaticFiles(directory=DIST_DIR / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str):
        file = (DIST_DIR / path).resolve()
        if path and file.is_file() and DIST_DIR.resolve() in file.parents:
            return FileResponse(file)
        return FileResponse(DIST_DIR / "index.html")
