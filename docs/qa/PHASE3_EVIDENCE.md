# Phase 3 Verification Evidence — Identity, State Machine, RBAC & Private Data (`qa/phase-3`)

- **Scope:** `P3-001`..`P3-009`, `SEC-001`..`SEC-010`

## Changes Implemented
1. **Shared-Contact / Phone Collision Protection (`routes/auth.py`, `app.py`):**
   - `/intern/login` and `/check-email` check `LIMIT 2` on phone lookups; when multiple active accounts share a mobile number, both return `409` (`ambiguous_phone`) without leaking emails or logging into an arbitrary account.
2. **State Machine Enforcement & Immutable Audit Attribution (`app.py`):**
   - Added `admin_audit_log` DDL (`actor`, `actor_role`, `action`, `target_type`, `target_id`, `old_value`, `new_value`, `reason`, `request_id`, `created_at`) and `record_admin_audit` / `record_enrollment_history` helpers.
   - Routed `mentor_update_status` and `admin_application_update` through `transition_application(...)` with optimistic locking (`409` on concurrent modification, `403` on unauthorized mentor target, `400` on invalid transition).
   - Recorded `enrollment_status_history`, `application_status_history`, and `admin_audit_log` in `admin_enrollment_review` and `admin_update_application_status` using the authenticated actor email.
3. **Session & Private Upload Revocation on Deactivation (`services/auth_service.py`, `app.py`):**
   - Updated `AuthService.get_current_user` and `app.py:get_current_user` to verify the backing account row (`intern_accounts`, `companies`, `mentors`, `staff_accounts`) has `is_active=1`.
   - Updated `/uploads/<path:filename>` to resolve active entities (`current_intern`, `current_company`, `current_mentor`, `current_staff`, `require_admin`), immediately returning `401` if deactivated.
4. **Privacy Export, Self-Service Deletion & Certificate Sanitization (`routes/intern.py`, `app.py`):**
   - Added `GET /api/account/export` returning filtered `PUBLIC`/`PRIVATE` user data (never `password_hash`, `mentor_note`, or `admin_note`) with `Cache-Control: private, no-store`.
   - Added `POST /api/account/delete` (authenticated + CSRF + password verified), deactivating `intern_accounts`, clearing all `user_sessions`, recording `admin_audit_log`, and clearing auth cookies.
   - Fixed `/portal/certificate/<cert_id>` SQL alias collision (`COALESCE(NULLIF(c.name, ''), a.name, ap.name, 'Intern') AS recipient_name`) so public verification renders recipient names cleanly without PII leakage.

## Executed Verification Commands
- `pytest tests/security/test_phase3_identity_rbac_privacy.py tests/test_privacy_field_classification.py tests/test_application_state_machine.py tests/test_enrollment_state_machine.py tests/test_upload_sandbox.py -q` -> **50 passed in 10.27s**
