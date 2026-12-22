# Portfolio Contact API (FastAPI)

Separate FastAPI web service for handling validated contact form submissions from the React/Vite portfolio frontend without exposing any email credentials in browser code.

## Endpoints

- `GET /health` — Render health check (`{ "status": "ok", "emailConfigured": true|false }`)
- `POST /api/contact` — Validates `{ name, email, subject, message }` and sends email via **Resend** (recommended on Render) or **SMTP**

## Local Development

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

## Render Web Service Settings

- **Root Directory:** `backend`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
- **Health Check Path:** `/health`
