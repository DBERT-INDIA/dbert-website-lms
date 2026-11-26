# QA Remediation Bug Register

| ID | Priority | Phase | Status | Summary & Observed Evidence |
|---|---|---|---|---|
| QA-001 | P0 | 1 | `CONFIRMED` | `apps/portal/.env.production.sample` contains real-looking `SMTP_PASS` value; must replace with placeholder & enforce secret scanner. |
| QA-002 | P0 | 1 | `CONFIRMED` | `.agent/MAILER_ARCHITECTURE_REPORT.md` claims `EMAIL_PROVIDER=cpanel_api` default while runtime `apps/portal/app.py:528` & EC2 `.env` use `EMAIL_PROVIDER=smtp`. Align docs + outbox failover. |
| QA-003 | P0 | 2 | `CONFIRMED` | `apps/portal/routes/payment.py` & duplicate handlers in `apps/portal/app.py:19511–19780` lack server-side `payment_intents` order binding; `verify-payment` accepts client `product_type`/`joining_date`/`domain`; `PaymentService.UPI_AMOUNT` defaults to `"1000"` instead of `"499"`. |
| QA-004 | P0 | 2 | `CONFIRMED` | `routes/payment.py:145` & `app.py` log & skip `ApplicationStateMachineError` before committing enrollment; financial ledger + application state transitions + unique UTR/payment constraints must be atomic. |
| QA-005 | P0 | 1 | `CONFIRMED` | `apps/portal/tests/conftest.py:30` globally mutates `CSRF_EXEMPT_ENDPOINTS` for ~28 routes and leaves `os.environ["DB_FILE"]` dirty across tests. |
| QA-006 | P1 | 0 | `VERIFIED` | Fixed port/path drift in `apps/portal/deploy/nginx.conf` (`5001`, `/var/www/dbert-website-lms`) & `apps/portal/deploy/deploy_ec2.sh` (`3001`/`5001`); documented canonical `deploy/` units in `docs/qa/DEPLOYMENT_TOPOLOGY.md`. |
| QA-007 | P1 | 8 | `INVESTIGATING` | Prior sign-off docs not tied to current SHA or full P0/P1 evidence; will close at Phase 8 Gate against exact frozen candidate SHA. |
| QA-008 | P1 | 5 | `IN_PROGRESS` | Public "Free Track" ambiguity remediated at `0aaef12`; remaining transactional emails/receipts/legacy copy audit completes in Phase 5. |
| QA-009 | P1 | 5 | `INVESTIGATING` | E2E suite must cover real Postgres `dbert_qa_staging`, failure injection (`SF-001..015`), and UX journeys (`UX-001..010`). |
| QA-010 | P1 | 6 | `INVESTIGATING` | Frontend deterministic build + Playwright mobile/desktop matrix (`320..1920px`) & `test_challenger_m3_2.py` CSP test navigation fix scheduled in Phase 6. |
| QA-011 | P1 | 0 | `CONFIRMED` | `dbert_user` cannot `LOCK TABLE dbert_internship.intern_articles_backup_20261114` during `pg_dump` (`postgres` superuser needed or backup table cleanup/grant); documented in Phase 0 evidence & Phase 7 schema sync. |
