# Phase 8 Release Gate Sign-Off (`qa/phase-8`)

- **Candidate Code Branch / Frozen SHA:** `qa/phase-8` @ `9ae82ee`
- **Baseline Branch / SHA:** `main` @ `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac`
- **Closed Finding:** `QA-007` (All 11 P0/P1 items `QA-001`..`QA-011` `VERIFIED`)

## Gate Checks Passed
1. **Consolidated Pytest Suite (on frozen `9ae82ee`):** `221 passed, 0 failed` (`145.15s`, zero skipped or relaxed security assertions).
2. **Website Next.js Build & Type Check:** `npx tsc --noEmit && npm run build` succeeded (`975/975` static/SSG/dynamic routes compiled cleanly).
3. **Isolated PostgreSQL Migration & Backup Rehearsal (`dbert_qa_staging`):** Executed `apps/portal/migrations/qa_phase2_3_postgres.sql` (`rc=0`), verified `unique_violation` enforcement and `pg_dump` rehearsal cleanly (`0` errors, `0` duplicate `utr`/`razorpay_payment_id` rows).
4. **Workspace Hygiene:** Zero secrets in `.env*.sample`/`.env.example`; canonical `https://dbert.in`, `https://lms.dbert.in`, and `EMAIL_PROVIDER=smtp` architecture documented and enforced. Pre-existing non-QA WIP blog/telemetry files remain unstaged cleanly for independent operator disposition.

See [.agent/FINAL_RELEASE_GATE_REPORT.md](../../.agent/FINAL_RELEASE_GATE_REPORT.md) for the full Phase 0–8 summary and production cutover checklist.
