# DBERT Mailer Architecture Specification (`QA-002`)

**Date:** 2026-11-27  
**Project:** DBERT LMS  
**Canonical Transport:** Google Workspace SMTP Pool (`EMAIL_PROVIDER=smtp`) + Explicit Relay Failover

---

## 1. Canonical Endpoint & Transport Configuration

- **Canonical Primary Transport:** `EMAIL_PROVIDER=smtp` (`smtp.gmail.com:465` + `SMTP_ACCOUNTS_JSON` via `services/delivery_service.py` / `_smtp_send_raw`).
- **Documented Failover Relay:** `cpanel_api` (`https://mailer.aivaratech.online/send`) and AWS SES (`EMAIL_PROVIDER=ses`) exist solely as explicit fallback/configured alternatives when SMTP pool capacity is exhausted or configured per-environment.
- **App Configuration (`apps/portal/app.py`):**
  - `EMAIL_PROVIDER` defaults to `"smtp"`.
  - `CPANEL_EMAIL_API_URL` defaults to `https://mailer.aivaratech.online/send`.

---

## 2. Unit & Regression Verification

- Unit test suite (`tests/test_mailer_architecture.py`) validates both the `smtp` canonical provider default and the HTTP failover payload dispatch to `https://mailer.aivaratech.online/send`.
