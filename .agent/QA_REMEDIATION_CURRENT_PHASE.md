# QA Remediation Current Phase

- **Current Phase:** Phase 3 Complete (`VERIFIED` on `qa/phase-3`), Transitioning to Phase 4 on `qa/phase-4`
- **Baseline Branch / SHA:** `main` @ `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac` (Phase 0 `584cd52`, Phase 1 `340cd73`, Phase 2 `ec5ad93`)
- **Blockers:** None (`p0_open: 0`).
- **Next Exact Action:** Branch `qa/phase-4` from `qa/phase-3` and execute Phase 4 (`P4-001`..`P4-011`, `SF-001`..`SF-015`): verify atomic outbox claim/lease/DLQ, external HTTP timeouts/retries, AI evaluator fail-closed timeout handling (`SF-010`), fetch error/401/403 frontend contracts, canonical domains (`dbert.in`, `lms.dbert.in`) across email templates, and cron safety.
