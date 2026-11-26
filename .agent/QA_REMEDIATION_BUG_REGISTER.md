# QA Remediation Bug Register

| ID | Priority | Phase | Status | Summary & Observed Evidence |
|---|---|---|---|---|
| QA-001 | P0 | 1 | `VERIFIED` | Sanitized `apps/portal/.env.production.sample` & `data/archive/dbert-api-package/.env.example`; added `test_qa001_no_credential_like_secrets_in_env_samples`. |
| QA-002 | P0 | 1 | `VERIFIED` | Aligned `.agent/MAILER_ARCHITECTURE_REPORT.md` & `app.py` comments to canonical `EMAIL_PROVIDER=smtp` primary + `cpanel_api`/SES failover. |
| QA-003 | P0 | 2 | `VERIFIED` | Removed duplicate Razorpay handlers from `apps/portal/app.py`; consolidated canonical blueprint in `apps/portal/routes/payment.py`; fixed `PaymentService.UPI_AMOUNT` default (`1000` -> `499`); enforced server-side `payment_intents` order/ownership/expiry/amount binding across LMS and Next.js `/api/payments/*`. |
| QA-004 | P0 | 2 | `VERIFIED` | Added `payment_intents` DDL & partial unique indexes (`idx_enrollments_rzp_pay`, `idx_enrollments_utr_unique`, `idx_post_hire_rzp_pay`, `idx_course_pay_rzp_pay`); fail-closed Razorpay webhook (`500` when secret unset); atomic rollback + `reconciliation_required` on `ApplicationStateMachineError`; verified via 22 financial/concurrency tests + 15 stage/boundary tests. |
| QA-005 | P0 | 1 | `VERIFIED` | Removed global `CSRF_EXEMPT_ENDPOINTS.update` from `conftest.py`, fixed `DB_FILE` restore, removed browser routes from `CSRF_EXEMPT_ENDPOINTS` in `app.py`, enforced constant-time cron/sync checks (`test_phase1_boundaries.py`). |
| QA-006 | P1 | 0 | `VERIFIED` | Fixed port/path drift in `apps/portal/deploy/nginx.conf` (`5001`, `/var/www/dbert-website-lms`) & `apps/portal/deploy/deploy_ec2.sh` (`3001`/`5001`); documented canonical `deploy/` units in `docs/qa/DEPLOYMENT_TOPOLOGY.md`. |
| QA-007 | P1 | 8 | `INVESTIGATING` | Prior sign-off docs not tied to current SHA or full P0/P1 evidence; will close at Phase 8 Gate against exact frozen candidate SHA. |
| QA-008 | P1 | 5 | `VERIFIED` | Eliminated residual `"₹0 (Fully Sponsored)"` Fellowship fee label on `portal_offer_letter.html` & `portal_offer_print.html` and verified `/llms.txt`, `/`, `/terms`, and transactional email receipts use canonical two-track wording & domains (`test_phase5_funnel_ux.py`). |
| QA-009 | P1 | 5 | `VERIFIED` | Hardened `_safe_portal_next` against backslash/control-char/@ open redirects, isolated `test_offer_letter_portal.py` onto temp DB, updated CSRF/stage assertions in `test_golden_journey.py`, and verified 22 funnel/offer/pricing/lifecycle tests pass (`0` failures). |
| QA-010 | P1 | 6 | `INVESTIGATING` | Frontend deterministic build + Playwright mobile/desktop matrix (`320..1920px`) & `test_challenger_m3_2.py` CSP test navigation fix scheduled in Phase 6. |
| QA-011 | P1 | 0 | `CONFIRMED` | `dbert_user` cannot `LOCK TABLE dbert_internship.intern_articles_backup_20261114` during `pg_dump` (`postgres` superuser needed or backup table cleanup/grant); documented in Phase 0 evidence & Phase 7 schema sync. |
