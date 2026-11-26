# Phase 7 Verification Evidence — Data Integrity, PostgreSQL Staging, Health/Readiness & Load (`qa/phase-7`)

- **Closed Findings:** `QA-011` (`P7-001`..`P7-012`)

## Changes Implemented & Staging Rehearsals
1. **Isolated PostgreSQL Migration & Ownership Audit (`apps/portal/migrations/qa_phase2_3_postgres.sql`, `dbert_qa_staging`):**
   - Audited `dbert_qa_staging` on EC2 (`ubuntu@3.26.237.171`): confirmed `0` duplicate `razorpay_payment_id` rows and `0` duplicate non-empty `utr` rows across all `471` enrollments (`3,152` intern accounts, `5,300` applications).
   - Executed `ALTER TABLE IF EXISTS dbert_internship.intern_articles_backup_20261114 OWNER TO dbert_user`, created `payment_intents`, `admin_audit_log`, `enrollments.{payment_intent_id,submission_id,utr_number}`, and all 4 partial unique payment/UTR indexes on `dbert_qa_staging` with `ON_ERROR_STOP=1` (`rc=0`).
   - Verified PostgreSQL `unique_violation` enforcement on `payment_intents.intent_id` in rolled-back `DO $$` block and executed `pg_dump -Fc dbert_qa_staging` rehearsal (`8.3M`).
   - Synchronized `docs/POSTGRES_SCHEMA.sql` and `apps/portal/docs/POSTGRES_SCHEMA.sql` with Phase 2–3 schema definitions (`P7-003`).
2. **Health vs Readiness Separation (`apps/portal/services/telemetry_service.py`):**
   - Updated `check_readiness` required tables to verify `applications`, `enrollments`, `intern_accounts`, `event_outbox`, `payment_intents`, and `admin_audit_log`.
   - Verified `/health` stays `200 OK` during simulated DB pool exhaustion while `/ready` returns `503 not_ready` (`P7-011`).
3. **Load Smoke & Integrity Dashboard Verification (`apps/portal/tests/security/test_phase7_ops_health_load.py`, `test_integrity_dashboard.py`):**
   - 8 concurrent worker threads × 4 routes (`32` requests across `/health`, `/program`, `/jobs`, `/api/payment/config`): `100%` HTTP 200 and `p95 < 2000ms`.
   - Fixed CSRF header requirement in `test_integrity_dashboard.py:test_admin_heal_endpoint_execution`.

## Executed Verification Commands
- EC2 `dbert_qa_staging` PostgreSQL DDL migration + `unique_violation` + `pg_dump` rehearsal -> **`rc=0`**
- `cd apps/portal; pytest tests/security/test_phase7_ops_health_load.py tests/test_integrity_dashboard.py -q` -> **18 passed in 8.63s**
