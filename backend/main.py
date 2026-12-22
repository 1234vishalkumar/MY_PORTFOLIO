"""FastAPI contact service for Vishal Kumar's portfolio (Render-ready)."""

from __future__ import annotations

import logging
import os
import smtplib
import time
from email.message import EmailMessage

import httpx
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    pass

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("portfolio-contact-api")


def _parse_origins(raw: str) -> list[str]:
    return [origin.strip().rstrip("/") for origin in raw.split(",") if origin.strip()]


ALLOWED_ORIGINS = _parse_origins(os.getenv("ALLOWED_ORIGINS", ""))
RATE_LIMIT_SECONDS = int(os.getenv("RATE_LIMIT_SECONDS", "30"))
CONTACT_RECEIVER_EMAIL = os.getenv("CONTACT_RECEIVER_EMAIL", "").strip()
CONTACT_FROM_EMAIL = os.getenv("CONTACT_FROM_EMAIL", "").strip()
RESEND_API_KEY = os.getenv("RESEND_API_KEY", "").strip()

SMTP_HOST = os.getenv("SMTP_HOST", "").strip()
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "").strip()
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "").strip()

_last_submission_by_ip: dict[str, float] = {}

app = FastAPI(
    title="Vishal Kumar Portfolio Contact API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url=None,
)

if ALLOWED_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=ALLOWED_ORIGINS,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Accept"],
    )
else:
    logger.warning(
        "ALLOWED_ORIGINS is empty. Cross-origin browser requests will be blocked "
        "until your deployed Render frontend URL is configured."
    )


class ContactPayload(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(..., min_length=2, max_length=180)
    message: str = Field(..., min_length=10, max_length=4000)


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def _mail_provider() -> str | None:
    if RESEND_API_KEY and CONTACT_RECEIVER_EMAIL and CONTACT_FROM_EMAIL:
        return "resend"
    if SMTP_HOST and SMTP_USER and SMTP_PASSWORD and CONTACT_RECEIVER_EMAIL:
        return "smtp"
    return None


async def _send_via_resend(payload: ContactPayload) -> None:
    async with httpx.AsyncClient(timeout=15.0) as client:
        response = await client.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "from": CONTACT_FROM_EMAIL,
                "to": [CONTACT_RECEIVER_EMAIL],
                "reply_to": str(payload.email),
                "subject": f"[Portfolio] {payload.subject}",
                "text": (
                    f"Name: {payload.name}\n"
                    f"Email: {payload.email}\n"
                    f"Subject: {payload.subject}\n\n"
                    f"{payload.message}\n"
                ),
            },
        )
    if response.status_code >= 400:
        logger.error("Resend API error status=%s", response.status_code)
        raise RuntimeError("Email provider rejected request")


def _send_via_smtp(payload: ContactPayload) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio] {payload.subject}"
    msg["From"] = CONTACT_FROM_EMAIL or SMTP_USER
    msg["To"] = CONTACT_RECEIVER_EMAIL
    msg["Reply-To"] = str(payload.email)
    msg.set_content(
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Subject: {payload.subject}\n\n"
        f"{payload.message}\n"
    )

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=15) as server:
        server.starttls()
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.send_message(msg)


@app.get("/health")
async def health_check() -> dict[str, object]:
    """Lightweight health check endpoint for Render."""
    provider = _mail_provider()
    return {
        "status": "ok",
        "emailConfigured": provider is not None,
        "provider": provider or "none",
    }


@app.post("/api/contact")
async def submit_contact(payload: ContactPayload, request: Request) -> dict[str, str]:
    """Validate and forward a portfolio contact submission."""
    provider = _mail_provider()
    if provider is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "Email delivery is not configured on the backend yet. "
                "Set RESEND_API_KEY (recommended) or SMTP credentials in Render."
            ),
        )

    ip = _client_ip(request)
    now = time.monotonic()
    last = _last_submission_by_ip.get(ip, 0.0)
    if now - last < RATE_LIMIT_SECONDS:
        retry_after = max(1, int(RATE_LIMIT_SECONDS - (now - last)))
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Please wait {retry_after} seconds before sending another message.",
        )

    try:
        if provider == "resend":
            await _send_via_resend(payload)
        else:
            _send_via_smtp(payload)
    except Exception:
        logger.exception("Failed to send contact email via %s", provider)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to deliver your message right now. Please try emailing directly.",
        ) from None

    _last_submission_by_ip[ip] = now
    return {"message": "Message sent successfully. Thank you for reaching out."}
