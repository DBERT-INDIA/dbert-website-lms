# QA Remediation Current Phase

- **Current Phase:** Phase 0 Complete (Pending Gate Approval / Transitioning to Phase 1 on `qa/phase-1`)
- **Baseline Branch / SHA:** `main` @ `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac`
- **Blockers:** None (`dbert_qa_staging` PostgreSQL restore DB provisioned cleanly on EC2 host without affecting live `dbert_lms`).
- **Next Exact Action:** Start `qa/phase-1` (Phase 1: Scrub `.env.production.sample`, enforce secret scanner, align `EMAIL_PROVIDER=smtp` documentation + outbox tests, remove global `CSRF_EXEMPT_ENDPOINTS` mutation from `conftest.py`, add per-endpoint CSRF, auth, upload, and rate-limit tests).
