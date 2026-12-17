"""Backend tests. Run with:  pip install pytest httpx  &&  pytest"""
import os
import tempfile

os.environ["DB_PATH"] = os.path.join(tempfile.mkdtemp(), "test.db")
os.environ["ADMIN_TOKEN"] = "test-token"

from fastapi.testclient import TestClient  # noqa: E402
from main import app  # noqa: E402

client = TestClient(app)
good = {"name": "Test User", "email": "test@example.com", "message": "We want to modernize our platform."}


def test_health():
    assert client.get("/api/health").json()["status"] == "ok"


def test_contact_saved_and_listed():
    r = client.post("/api/contact", json={**good, "topics": ["Cloud"], "timeline": "1–3 months"})
    assert r.status_code == 201
    ref = r.json()["reference"]
    rows = client.get("/api/messages", headers={"X-Admin-Token": "test-token"}).json()
    assert rows[0]["reference"] == ref and rows[0]["topics"] == "Cloud"


def test_bad_email_rejected():
    r = client.post("/api/contact", json={**good, "email": "nope"})
    assert r.status_code == 422


def test_honeypot_not_stored():
    before = len(client.get("/api/messages", headers={"X-Admin-Token": "test-token"}).json())
    client.post("/api/contact", json={**good, "website": "spam.example"})
    after = len(client.get("/api/messages", headers={"X-Admin-Token": "test-token"}).json())
    assert before == after


def test_messages_need_token():
    assert client.get("/api/messages").status_code == 401
