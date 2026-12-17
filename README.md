# Megan Soft — Website Redesign (Concept / POC)

A modern corporate website concept for Megan Soft, built with **React** (frontend) and **Python FastAPI** (backend).

```
megansoft-web/
├── frontend/              React 19 + Vite single-page app
│   ├── src/data/content.js   ← all website text in one place (easy to edit)
│   ├── src/pages/            Home, About, Contact pages
│   ├── src/components/       Header, footer, animations, icons, brand graphic
│   └── src/styles.css        Design system (logo colours: navy #2A4AA6, cyan #13B4E4; font: Jost)
├── backend/               Python FastAPI service
│   ├── main.py               Contact API, spam protection, SQLite storage, email alerts
│   └── test_main.py          Automated tests
└── .github/workflows/     Runs the tests and deploys the site to GitHub Pages on every push
```

## Run it locally

Frontend (needs Node.js 20+):
```
cd frontend
npm install
npm run dev          # http://localhost:5174
```

Backend (needs Python 3.10+):
```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000    # API docs at http://localhost:8000/docs
```
While both run, the contact form on the local site saves real enquiries through the Python API.

## Deploy

- **GitHub Pages (frontend only):** push to `main`; the workflow builds and publishes it. In the repo,
  set *Settings → Pages → Source* to **GitHub Actions** once. Without a backend, the contact form runs in demo mode.
- **Full site with the Python backend:** build the frontend (`npm run build`), then run the backend on any
  Python host (Render, Railway, Azure App Service, AWS). `main.py` serves the built site and the API together.
  To keep the site on GitHub Pages and the API elsewhere, build with `VITE_API_URL=https://your-api-host`
  and set `ALLOWED_ORIGINS` on the API to the Pages URL.

## Backend settings (environment variables)

| Variable | Purpose |
|---|---|
| `ALLOWED_ORIGINS` | Sites allowed to call the API (comma-separated) |
| `ADMIN_TOKEN` | Secret for reading saved enquiries at `GET /api/messages` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `NOTIFY_EMAIL` | Email each new enquiry to the sales team |
