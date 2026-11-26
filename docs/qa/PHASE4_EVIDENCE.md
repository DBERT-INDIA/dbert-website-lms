# Phase 4 Verification Evidence — Backend Contracts, Outbox Leases & External Resilience (`qa/phase-4`)

- **Scope:** `P4-001`..`P4-011`, `SF-001`..`SF-015`

## Changes Implemented
1. **Atomic Conditional Outbox Claim (`apps/portal/services/outbox_service.py`):**
   - Updated `claim_outbox_batch` to atomically claim each eligible row individually using `UPDATE event_outbox SET status='PROCESSING', locked_by=?, lock_expires_at=? WHERE id=? AND status IN ('PENDING', 'RETRYING') AND (next_retry_at IS NULL OR next_retry_at <= ?)`, checking `cur.rowcount == 1`. Prevents concurrent worker overlap.
2. **Cron Authorization & HTTP Method Safety (`apps/portal/app.py`):**
   - Changed `/cron/cohort-reminders` from `methods=["POST", "GET"]` to `methods=["POST"]`.
   - Enforced `secrets.compare_digest` (`401` on unauthorized) on `/cron/cohort-reminders` and `/cron/expire-posts`.
3. **Timeouts, Fail-Closed AI & Canonical Mailer Audit:**
   - Verified explicit timeouts on all outbound HTTP/SMTP/Gemini calls (`timeout=3..30` across `app.py`, `gemini_provider.py`, `cpanel_api` HTTP bridge, OneSignal, GA4, Turnstile, reCAPTCHA).
   - Verified `StipendEvaluator.evaluate` on timeout/missing API key routes safely to `AI_FAILED_MANUAL_REVIEW` / `AI_UNCONFIGURED_MANUAL_REVIEW` with `score=None` (never auto-approves).
   - Confirmed zero `dbert.online` occurrences across `app.py`, `templates/*.html`, and `services/*.py`.

## Executed Verification Commands
- `pytest tests/security/test_phase4_reliability.py tests/test_outbox_resilience.py tests/test_mailer_architecture.py -q` -> **17 passed in 5.74s**
