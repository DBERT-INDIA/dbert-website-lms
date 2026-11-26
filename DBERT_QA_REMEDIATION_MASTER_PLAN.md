# DBERT Website + LMS — QA Remediation Master Plan

**Repository:** `DBERT-INDIA/dbert-website-lms`  
**Audit baseline:** 2026-11-26  
**Default branch inspected:** `main`  
**Primary public host observed:** `https://lms.dbert.in`  
**Legacy host observed:** `https://internship.dbert.online`  
**Status:** AUDIT FINDINGS RECORDED — remediation not yet executed  

> This is an evidence-driven execution plan, not a declaration that the platform is broken everywhere or that every item below is already reproduced. The agent must re-check every finding against the current checked-out commit and deployed environment before changing code. Never mark a task complete because documentation says it was completed previously.

---

## 0. Non-negotiable execution rules

1. **Preserve before changing.** Record `git status`, current branch, `git rev-parse HEAD`, remote URLs, deployed commit if accessible, active systemd unit(s), Nginx config, environment variable names (never values), database type/schema version, and backup status. Never run `git reset --hard`, force push, destructive migration, bulk data repair, or deployment until the operator approves and a restorable backup exists.
2. **No secret disclosure.** Do not print secrets in logs, tests, issues, reports, CI output, terminal transcripts, or this plan. Treat any credential-like value committed to any sample/config as compromised. Rotate at its provider and inspect Git history, forks, caches, deployment copies and access logs. Removing it from HEAD does not remove historical exposure.
3. **Verify current truth.** `.agent/PROGRESS.json`, historical reports, README claims, CI badges and old test runs are leads only. Reproduce each claim on the current commit. Record commit SHA, test command, environment, timestamp, result and evidence.
4. **Tests must not weaken production defenses.** Do not globally disable CSRF, auth, rate limits, or authorization to make tests pass. Use explicit test-only app configuration and endpoint-specific exemptions that match production contracts.
5. **Do not fake external services.** Use sandbox/test credentials and deterministic provider adapters. Do not send real emails, collect real payments, issue live refunds, or mutate production user records during testing.
6. **No swallowed failure.** Catch only expected exceptions. Every caught operational error must produce safe user feedback, structured logs/metrics, and retry/reconciliation behavior where appropriate. Never return success before the durable operation has committed.
7. **Financial operations fail closed.** Client-supplied amount, status, role, payment state, discount, stipend or ownership is never authoritative. Every financial event must be bound to server-side intent and idempotent in the database.
8. **One canonical product policy.** Establish an approved source of truth for program names, fee, deposit, refund rules, verification fee, stipend wording, placement guarantee, program duration and terms. Do not independently hardcode these in multiple templates/routes.
9. **Small reversible changes.** One task/PR per coherent change. Add regression tests before or with the fix. Avoid unrelated refactors during P0 repair.
10. **Definition of fixed:** reproduce failure → make minimal correction → verify persisted state → run negative/retry/concurrency tests → attach evidence → obtain review.

## 1. Initial audit observations (must revalidate)

| ID | Priority | Observation from repository/live inspection | Required validation |
|---|---|---|---|
| QA-001 | P0 | `apps/portal/.env.production.sample` contained a credential-like `SMTP_PASS` value. | Revoke/rotate; inspect full Git history and all deployment copies. Do not reproduce or print value. |
| QA-002 | P0 | Same sample configured Gmail SMTP as primary while the Phase 22 report claims all app mail routes through DBERT Mailer and zero direct SMTP. | Trace all actual send paths, runtime provider selection, workers, fallback and deployment env. Resolve one approved architecture. |
| QA-003 | P0 | Razorpay verification validates HMAC but, in inspected route, no local payment-intent lookup is evident before enrollment mutation; client resubmits product/domain/joining date. | Trace full code, webhook and schema. Require local order ownership, amount/currency/product/status binding and provider payment-state verification. |
| QA-004 | P0 | Payment route records `UPI_AMOUNT`/`PAID_PROGRAM_AMOUNT` rather than deriving persisted amount from an immutable payment intent; state transition errors can be logged and skipped while payment/enrollment is committed. | Confirm exact intended business semantics. Make financial ledger and business state atomic or durable/reconcilable; never silently skip required transition. |
| QA-005 | P0 | Shared test fixture mutates `CSRF_EXEMPT_ENDPOINTS` for many state-changing endpoints. | Remove broad global exemption mutation; test production CSRF boundary per endpoint and preserve only documented server-to-server exemptions. |
| QA-006 | P1 | Deployment files disagree: Nginx proxies to 5000; supplied legacy systemd service binds 5001; deployment script checks 5000. | Identify active service and actual root paths; make one canonical deployment config and test it. |
| QA-007 | P1 | QA progress/report claims all phases complete, while QA master plan contains unresolved risks and incomplete checklist entries; dated sign-off is not tied to the current production SHA. | Reopen gate. Tie evidence to exact source SHA and deployed artifact SHA. |
| QA-008 | P1 | Public pages describe different pricing/deposit/verification-fee combinations between hosts/product pages. | Approve one product/fee policy and verify every public entry, checkout, terms, FAQ, receipt and email. |
| QA-009 | P1 | Existing Golden Applicant Journey is a useful test but does not by itself prove production PostgreSQL, browser, payment-provider, mail-provider, worker and deployment journeys. | Build layered integration + browser E2E + failure injection suite. |
| QA-010 | P1 | Repo contains a very large Flask app/template and bundled frontend asset; server-side file inspection did not establish a fresh reproducible frontend build. | Identify source frontend, build pipeline, generated assets and cache/version strategy; build from clean checkout. |

**Evidence paths reviewed:** `.agent/CURRENT_PHASE.md`, `.agent/PROGRESS.json`, `.agent/FINDINGS.md`, `.agent/FINAL_RELEASE_GATE_REPORT.md`, `.agent/FINAL_SECURITY_REGRESSION_REPORT.md`, `.agent/END_TO_END_JOURNEYS_REPORT.md`, `.agent/ERROR_HANDLING_AUDIT_REPORT.md`, `apps/portal/routes/payment.py`, `apps/portal/routes/auth.py`, `apps/portal/routes/enrollment.py`, `apps/portal/services/payment_service.py`, `apps/portal/services/razorpay_client.py`, `apps/portal/tests/conftest.py`, `apps/portal/tests/security/test_security_regression.py`, `apps/portal/deploy/nginx.conf`, `apps/portal/deploy/deploy_ec2.sh`, `apps/portal/deploy/internship.service`, `apps/portal/.env.production.sample`, `DBERT_QA_REMEDIATION_MASTER_PLAN.md`.

**Important limits:** GitHub inspection does not prove that a deployed host uses this exact commit, that external providers are healthy, or that authenticated journeys work in a real browser. Those need staging access, valid test accounts, provider sandboxes and deployment evidence.

---

## 2. Severity and work order

- **P0 / stop-ship:** credential exposure, unauthorized access, payment misattribution/duplication, loss/corruption of applicant/payment data, unsafe deployment or backup failure.
- **P1 / release blocker for affected journey:** user trapped in enrollment/learning/admin journey, notification/sync failure without recovery, wrong fees or eligibility shown, critical mobile/browser breakage.
- **P2:** degraded but recoverable UX, inconsistent empty/loading/error state, non-critical analytics/performance issue.
- **P3:** cosmetic, copy or minor accessibility defect with a safe workaround.

Execution order: Phase 0 source/production safety → Phase 1 security/secrets → Phase 2 financial integrity → Phase 3 identity/RBAC/files → Phase 4 reliability/integrations → Phase 5 funnel and LMS journeys → Phase 6 frontend/browser/accessibility → Phase 7 observability/performance → Phase 8 release gate.

---

# PHASE 0 — Baseline, source integrity and safe recovery

**Goal:** Know exactly which code and data are running before modifying anything.  
**Default gate:** No destructive write or deployment until this phase passes.

### Tasks
- [ ] P0-001 Record repository URL, branch, exact HEAD SHA, `git status --short`, submodules, tags and remotes.
- [ ] P0-002 Inventory all apps, packages, runtime entrypoints, route registrations, templates, frontend source and generated assets.
- [ ] P0-003 Identify the canonical deployed domain(s), server(s), active systemd unit(s), Gunicorn process, ports, Nginx vhost, working directory and deployed SHA.
- [ ] P0-004 Diff deployed working tree against the intended Git commit without overwriting production changes.
- [ ] P0-005 Identify DB engine, connection string *presence only*, schema/migration revision, connection pool settings and data ownership boundaries.
- [ ] P0-006 Verify backups exist and perform a restore into an isolated environment; check row counts and key foreign-key invariants.
- [ ] P0-007 Map environment variables by name, source, required/optional status and consumer. Never write values into report.
- [ ] P0-008 Map scheduled jobs, workers, cron routes, queues, webhook endpoints and external provider dependencies.
- [ ] P0-009 Create a route inventory: method, path, blueprint, auth role, CSRF policy, rate limit, request schema, response schema, DB tables and downstream services.
- [ ] P0-010 Identify untracked/generated/private/customer data and ensure it is not overwritten by source deployment.

### Tests/evidence
- [ ] Source/deployment SHA comparison report.
- [ ] Successful database backup restore report with integrity checks.
- [ ] Route/API inventory exported to `docs/qa/ROUTE_INVENTORY.csv` or Markdown.
- [ ] Deployment topology diagram and canonical operations runbook.

**Gate 0:** exact production revision known; source/data backup restorable; no destructive action required to continue.

# PHASE 1 — Secrets, authentication, CSRF and security boundaries

**Goal:** Eliminate credential exposure and prove all protected routes deny unauthorized requests.

### Tasks
- [ ] P1-001 Rotate every credential-like secret found in current files, Git history, logs, CI variables and deployment snapshots. Revoke first; then rotate; then deploy new value.
- [ ] P1-002 Remove all real-looking credential values from samples. Use unmistakable placeholders; add secret-scanning pre-commit/CI and history scanning.
- [ ] P1-003 Reconcile email architecture: either DBERT Mailer-only or an explicitly approved multi-provider strategy with clear failover. Do not claim mailer-only while SMTP remains a runtime path.
- [ ] P1-004 Trace email provider selection, retries, fallback, provider response validation, outbox leasing and dead-letter handling.
- [ ] P1-005 Enumerate all mutating routes and require CSRF for browser-cookie authenticated requests. Exempt only verified server-to-server webhook routes protected by signature and cron endpoints protected by constant-time shared-secret validation.
- [ ] P1-006 Remove global test-time broad mutation of `CSRF_EXEMPT_ENDPOINTS`; use isolated app config and narrowly scoped fixtures.
- [ ] P1-007 Verify all login roles, password reset, email/phone normalization, session rotation, expiry, revocation and logout across devices.
- [ ] P1-008 Verify role and object authorization server-side on every endpoint, including alternate API/legacy routes and file URLs.
- [ ] P1-009 Test rate limits by IP/account/device; verify proxy-aware client IP configuration cannot be spoofed.
- [ ] P1-010 Verify secure cookie flags, host/domain scope, session storage, CSP nonce, CORS and security headers on all hostnames.
- [ ] P1-011 Verify upload allowlist using extension + MIME + magic bytes + size; random storage name; private storage; authorization on download; malware scanning if applicable.
- [ ] P1-012 Search for secrets in Git history and configure repository secret scanning. Document provider-side rotation evidence without including values.

### Required security tests
- [ ] Anonymous access to every protected route rejected.
- [ ] Intern A cannot read/update intern B's application, CV, receipt, messages, tasks, payment, certificate draft or profile.
- [ ] Intern/mentor/company/staff cannot reach admin or finance actions outside assigned permissions.
- [ ] Missing/invalid CSRF fails for every cookie-authenticated mutation; valid token passes.
- [ ] Webhook with invalid/missing signature fails closed; valid webhook is not rejected by session CSRF.
- [ ] Forged forwarded headers do not bypass rate limits or IP controls.
- [ ] Path traversal, double extension, MIME spoof, oversized file and direct upload URL attacks fail.
- [ ] No secret scanners report a live credential in current branch; historical findings have provider rotation evidence.

**Gate 1:** zero P0 security defects; no unrotated exposed credential; complete authorization/CSRF matrix.

# PHASE 2 — Payment, enrollment, refund and stipend ledger integrity

**Goal:** No payment can be lost, duplicated, attributed to the wrong user/product or falsely represented as enrollment.

### Tasks
- [ ] P2-001 Define canonical product catalogue and price source: product ID/type, INR amount, currency, applicable taxes, deposit/refund status, version, effective dates and eligibility.
- [ ] P2-002 Create durable `payment_intents`/equivalent record *before* provider checkout. Persist user/account ID, application ID, product ID/type, exact amount in minor units, currency, price version, provider, provider order ID, expiry and state.
- [ ] P2-003 Validate provider order ID belongs to current authenticated user and intent; do not trust product type, amount, email, joining date or domain resubmitted by browser.
- [ ] P2-004 Verify signature using constant-time comparison AND verify payment status/captured state from trusted provider API or a correctly authenticated webhook; handle eventual capture semantics deliberately.
- [ ] P2-005 Add database unique constraints for provider payment ID, provider order ID where applicable, webhook event ID and one-time intent consumption.
- [ ] P2-006 Use a single transaction to claim intent, insert immutable payment ledger entry, update enrollment/application state, and enqueue notification/outbox event. Roll back all on failure or persist a durable pending transition for reconciliation.
- [ ] P2-007 Fix the inspected pattern where a state-transition exception is logged and skipped but payment/enrollment can still commit. Required state transition must be atomic or durable and visible as pending reconciliation.
- [ ] P2-008 Persist amount from immutable payment intent/provider-verified order, not a current global environment price after checkout.
- [ ] P2-009 Add idempotency on webhook and verification by both order and payment IDs. Duplicate calls must return the canonical prior result without repeating side effects.
- [ ] P2-010 Handle webhook-before-browser, browser-before-webhook, duplicate webhook, out-of-order event, delayed capture, refund, failed payment and provider timeout.
- [ ] P2-011 Manual UPI proof flow: bind uploaded receipt/UTR to user + intent; prevent UTR reuse; require authorized reviewer; record rejection reason; define resubmission rules.
- [ ] P2-012 Cohort capacity must be enforced with a database-safe lock/constraint/atomic insert; test concurrent last-seat requests on PostgreSQL.
- [ ] P2-013 Separate payment status from enrollment/application status; enforce explicit legal transition graph and actor authority.
- [ ] P2-014 Stipend eligibility/approval/credit must use immutable ledger entries, one-time unique event IDs and reconciliation. Never award from client state or AI-only evaluation.
- [ ] P2-015 Reconcile enrollment/payment rows, gateway settlements, refunds, UTR claims and stipend ledger daily; alert on differences.
- [ ] P2-016 Add customer-visible receipt, exact paid amount, payment reference, refund/deposit terms and support route.

### Required failure-injection tests
- [ ] Payment provider creates order but DB persistence fails: no usable checkout response.
- [ ] Payment succeeds but browser closes: webhook/reconciliation completes once.
- [ ] Browser verification and webhook arrive concurrently: exactly one ledger payment and one enrollment transition.
- [ ] Same payment ID submitted by two accounts: second account denied.
- [ ] Valid signature for an order not owned by current user: denied.
- [ ] Amount/product differs from stored intent: denied and security event logged.
- [ ] Transition fails after payment capture: transaction rolls back or durable `RECONCILIATION_REQUIRED` state remains; user not shown false enrollment success.
- [ ] Email fails after commit: payment remains correct; durable mail retry exists; user can still see receipt/status.
- [ ] Refund event after capture and duplicate/out-of-order webhook: canonical state remains correct.
- [ ] Same manual UTR concurrently submitted: only one canonical claim.
- [ ] Two candidates compete for final cohort seat: no overbooking.
- [ ] Stipend approval replay: one ledger credit only.

**Gate 2:** zero P0 finance defects; ledger-to-enrollment reconciliation exact; replay/concurrency tests pass on production DB engine.

# PHASE 3 — Identity, application lifecycle, roles and private data

### Tasks
- [ ] P3-001 Define immutable canonical person/account identity and controlled duplicate-account linking process.
- [ ] P3-002 Add normalized unique identity constraints where business policy allows (email/phone with explicit shared-contact handling).
- [ ] P3-003 Define valid application state machine, actor permissions, required fields, terminal states and audit history.
- [ ] P3-004 Ensure selection, rejection, offer, enrollment, withdrawal and completion actions enforce preconditions and idempotency.
- [ ] P3-005 Ensure a candidate cannot self-approve, self-mark paid, self-issue certificate or self-award stipend/coins.
- [ ] P3-006 Verify direct object access for CVs, receipts, submissions, interview records, messages and certificates.
- [ ] P3-007 Verify account deletion/export/correction/consent workflows and retention policy against approved privacy commitments.
- [ ] P3-008 Validate input schemas server-side with bounds, type checks, canonicalization and safe error messages.
- [ ] P3-009 Ensure all admin/staff/mentor decisions generate immutable audit records with actor, timestamp, before/after, reason and request ID.

### Required tests
- [ ] State transition matrix covers every legal and illegal edge.
- [ ] Concurrent state changes use optimistic/pessimistic locking and produce one winner.
- [ ] Duplicate email/phone and account recovery cases do not disclose other accounts' data.
- [ ] Revoked/deactivated user loses all protected access, including existing sessions and direct files.
- [ ] Private data is not available through public CDN/static paths, predictable IDs or search indexing.

**Gate 3:** every private resource has object-level authorization; every lifecycle mutation has actor + transition validation + audit record.

# PHASE 4 — Backend contracts, email, workers and external integrations

### Tasks
- [ ] P4-001 Build route/API contract inventory and compare frontend calls with actual registered endpoints.
- [ ] P4-002 Standardize response envelope: stable `status`, machine-readable `code`, safe `message`, `request_id`, structured validation errors.
- [ ] P4-003 Confirm HTTP semantics: 400 validation, 401 unauthenticated, 403 unauthorized/CSRF, 404 unavailable resource, 409 conflict, 422 domain validation, 429 rate-limited, 5xx operational.
- [ ] P4-004 Trace all fetch/XHR calls for timeout, network rejection, non-JSON body, expired session, 401/403 redirect and retry behavior.
- [ ] P4-005 Ensure external HTTP calls have connect/read timeouts, bounded retries with jitter, retry budget and circuit breaker where suitable.
- [ ] P4-006 Verify outbox uses atomic claim/lease, lease expiry, bounded retries, dead-letter queue, deduplication and alerting.
- [ ] P4-007 Test DB connection loss, pool exhaustion, provider 429/500/timeout, malformed provider response and DNS/TLS failure.
- [ ] P4-008 Verify cron jobs have authorization, overlap protection, bounded work, observability and no unauthenticated state-changing route.
- [ ] P4-009 Remove stale fallback behavior that reports success when an external dependency failed.
- [ ] P4-010 Confirm email templates, links, sender identity and host are canonical across all program types.
- [ ] P4-011 Verify AI/tutor/evaluator outage cannot silently approve, fail or lose a candidate task; store pending/retry state.

### Required tests
- [ ] Contract tests cover all frontend API calls and route schemas.
- [ ] Every error path shows recoverable UI with a retry/support path.
- [ ] Outbox workers can crash after provider acceptance without duplicate side effect.
- [ ] Two workers cannot claim one event simultaneously.
- [ ] Worker lease expires and item becomes safely retryable.
- [ ] External provider failure leaves durable pending state and emits alert.

**Gate 4:** no silent operational failures; all critical integrations retry/reconcile safely and surface traceable state.

# PHASE 5 — Complete website, registration and LMS funnel journeys

### Tasks
- [ ] P5-001 Define one canonical website → LMS route map and redirects for old domain/path/bookmarks.
- [ ] P5-002 Standardize all public prices, refundable deposit wording, verification fee, eligibility, hours, stipend ranges, duration and placement/guarantee claims.
- [ ] P5-003 For each CTA, verify exact destination, query parameters, login return URL, form prefill and intended next step.
- [ ] P5-004 Remove CTA dead ends, placeholder links, `href="#"`, stale links, broken anchors, unavailable routes and buttons without handlers.
- [ ] P5-005 Ensure logged-out user returns to intended application/checkout/course after login, without open redirect.
- [ ] P5-006 Preserve multi-step form draft safely across refresh, back/forward, session expiry and network outage.
- [ ] P5-007 Make application status page show current state, timeline, required action, expected response/support contact and no misleading payment CTA.
- [ ] P5-008 Ensure selected candidate sees only the correct offer/product/amount and refund policy.
- [ ] P5-009 Ensure payment failure, rejected manual receipt and expired intent have a clear retry/resubmit/support route.
- [ ] P5-010 Ensure confirmed learner sees course/roadmap/mentor/task entry points and empty-state recovery links.
- [ ] P5-011 Ensure task submission has autosave/draft/retry, allowed file types/size, status receipt and resubmission policy.
- [ ] P5-012 Ensure mentor evaluation, feedback, revision and escalation routes are visible and role-appropriate.
- [ ] P5-013 Ensure stipend status/eligibility, approval timing and payment reference are understandable.
- [ ] P5-014 Ensure certificate issuance is idempotent and public verification links resolve on canonical domain.
- [ ] P5-015 Ensure admin dashboard list/detail/action paths have empty/loading/error states and stale data refresh.
- [ ] P5-016 Verify no-data, zero search results, pagination boundaries, invalid filters, expired postings and out-of-stock/full cohort.

### Required journey suites
- [ ] Visitor → signup → verify/reset as applicable → application → review status.
- [ ] Selected → payment → enrollment → confirmed LMS access.
- [ ] Payment success + browser closed → eventual confirmed status.
- [ ] Manual UPI submission → pending review → accept/reject → retry/refund policy.
- [ ] Learner → course → lesson → quiz → task → upload → submission receipt.
- [ ] Mentor → assigned review → feedback → resubmission → approve.
- [ ] Completion → certificate issue → public verification.
- [ ] Admin → review/application update → notification → audit history.
- [ ] All journeys include back/refresh/session expiry and network failure checkpoints.

**Gate 5:** 100% pass on P0/P1 user journeys in staging with seeded synthetic accounts and real service integration sandboxes.

# PHASE 6 — Frontend runtime, responsive design, accessibility and browser matrix

### Tasks
- [ ] P6-001 Identify maintained frontend source; never patch minified/generated assets as the only source change.
- [ ] P6-002 Rebuild from clean checkout using lockfile; verify build output is deterministic and deployable.
- [ ] P6-003 Add JS error capture, unhandled promise rejection capture and API request correlation.
- [ ] P6-004 Inspect console errors, failed network requests, missing chunks, stale service workers and cache invalidation.
- [ ] P6-005 Test responsive layouts at 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 CSS px.
- [ ] P6-006 Test Android Chrome, iOS Safari, desktop Chrome/Edge/Firefox/Safari supported versions.
- [ ] P6-007 Verify navigation, dialogs, tables, upload fields, date pickers, payment modal, menus and sticky elements on touch and keyboard.
- [ ] P6-008 Meet WCAG 2.2 AA target where practical: keyboard, focus visibility/order, labels, contrast, errors, heading structure, alt text and screen-reader names.
- [ ] P6-009 Prevent layout shifts and content clipping; verify zoom 200% and small landscape viewport.
- [ ] P6-010 Verify analytics/consent behavior does not block primary user journeys or leak sensitive form/payment data.
- [ ] P6-011 Verify fonts/assets/images/CDN dependencies fail gracefully and local fallbacks work.
- [ ] P6-012 Test JavaScript disabled/slow network for essential content and server-rendered fallback where expected.

### Required tests
- [ ] Playwright/Cypress browser E2E for all P0/P1 journeys on Chromium and WebKit; Firefox smoke where supported.
- [ ] No uncaught console exceptions on critical page journeys.
- [ ] No broken internal links/images/scripts/fonts on all route inventory pages.
- [ ] Visual snapshots at key breakpoints; review diffs, not blind auto-accept.
- [ ] Keyboard-only and mobile touch completion of critical flows.

**Gate 6:** no P0/P1 browser breakage; supported viewport/device journeys complete; accessibility blockers remediated or explicitly risk-accepted.

# PHASE 7 — Data integrity, performance, resilience and observability

### Tasks
- [ ] P7-001 Establish production-like PostgreSQL test baseline; test migrations from current production schema, not only fresh DB.
- [ ] P7-002 Check unique constraints, foreign keys, nullability, indexes, transaction isolation and query plans for critical tables.
- [ ] P7-003 Detect schema drift between models, migrations, SQL and production database.
- [ ] P7-004 Set request, DB, queue, email, payment and AI provider timeouts; avoid unbounded synchronous waits.
- [ ] P7-005 Load test read-heavy catalogue and critical login/payment/task routes with realistic concurrency and rate limits.
- [ ] P7-006 Test pool exhaustion, worker backlog, memory growth, slow query and provider outage recovery.
- [ ] P7-007 Verify cache keys include authorization/tenant boundaries and invalidate after mutations.
- [ ] P7-008 Implement structured logs with request ID, actor ID (non-sensitive), route, latency, outcome and error class.
- [ ] P7-009 Metrics: auth failures, 4xx/5xx, payment intents, payment mismatch, enrollment lag, outbox backlog, dead letters, sync lag, task submission errors, stipend reconciliation and certificate issuance.
- [ ] P7-010 Alert on critical thresholds and test alert delivery/runbook escalation.
- [ ] P7-011 Verify health vs readiness: liveness must not imply DB/payment/email readiness; readiness checks required dependencies.
- [ ] P7-012 Run backup/restore and rollback rehearsals; record RPO/RTO achieved.

### Suggested initial targets (ratify before contractual SLO)
- P0 user journey pass rate: 100%.
- Payment/enrollment/ledger mismatches: 0 unexplained.
- Duplicate financial effects: 0.
- Unauthorized private-resource accesses: 0.
- Untracked critical mail/sync failures: 0.
- API p95 and p99 targets: define from measured baseline and business requirements, not arbitrary assumptions.
- Restore and rollback: successful rehearsals before risky release.

**Gate 7:** production-like performance and recovery are measured; critical alerts are tested; no unexplained financial/data mismatch.

# PHASE 8 — Release candidate and production gate

### Tasks
- [ ] P8-001 Freeze candidate SHA and build immutable release artifact.
- [ ] P8-002 Verify no tracked secret, unexpected generated file, unreviewed migration or uncommitted source change.
- [ ] P8-003 Run unit, contract, integration, security, PostgreSQL, browser E2E, accessibility, performance smoke and migration tests.
- [ ] P8-004 Deploy to staging using the exact production deployment path/service config.
- [ ] P8-005 Run health/readiness, payment sandbox, webhook, mail sandbox and full golden journeys.
- [ ] P8-006 Verify backup checkpoint, rollback commands and on-call owner.
- [ ] P8-007 Compare staging and production env variable *names* and required configuration without exposing values.
- [ ] P8-008 Deploy progressively; observe metrics and logs; keep rollback window open.
- [ ] P8-009 Post-deploy verify critical read-only and synthetic journeys; reconcile payments/enrollments/outbox.
- [ ] P8-010 Archive SHA, artifact checksum, migration revision, deployment time, CI links, test evidence and approvals.
- [ ] P8-011 Update `.agent/PROGRESS.json`, `.agent/CURRENT_PHASE.md`, bug register and final report only from accepted evidence.

### NO-GO conditions
- Any unresolved P0 defect.
- Any known exposed credential not revoked/rotated.
- Any financial path can duplicate, misattribute or falsely confirm payment/enrollment.
- Any private CV/receipt/application/message is publicly retrievable.
- Any critical candidate/admin E2E journey fails.
- Any untracked failed payment/email/sync event can be lost permanently.
- No verified database backup restore or rollback for a risky migration.
- Release cannot be tied to a reviewed source SHA and immutable artifact.

**Final gate:** QA, Engineering, Operations/Finance and Product sign off on the same SHA with evidence; release owner approves deployment.

---

## 3. Test catalogue (minimum coverage)

### Silent failure / transaction
- [ ] SF-001 DB unavailable during application submit: no false success.
- [ ] SF-002 DB commit succeeds, email fails: durable mail retry; application preserved.
- [ ] SF-003 Duplicate application submitted concurrently: one canonical record or explicit duplicate response.
- [ ] SF-004 Same UTR claimed concurrently: one winner.
- [ ] SF-005 External LMS sync returns 500: durable retry state.
- [ ] SF-006 Remote sync commits then times out: retry does not duplicate.
- [ ] SF-007 Webhook delivered twice: one state transition.
- [ ] SF-008 Old failure webhook after success: cannot regress paid state.
- [ ] SF-009 Payment order used by another user: rejected.
- [ ] SF-010 AI evaluator timeout: no automatic approval.
- [ ] SF-011 Stipend approval repeated: one ledger credit.
- [ ] SF-012 Worker crashes after provider accepts email: retry is deduplicated or detected.
- [ ] SF-013 Two workers claim same event: atomic lease blocks duplicate processing.
- [ ] SF-014 Worker lease expires: safe re-claim and event history.
- [ ] SF-015 Certificate issuance retried: one credential ID.

### Funnel and frontend
- [ ] UX-001 Logged-out apply returns to intended apply target after login.
- [ ] UX-002 Refresh during multi-step form restores valid draft safely.
- [ ] UX-003 Successful submit gives reference + next action.
- [ ] UX-004 Under-review candidate sees status, timeline, support and no premature payment path.
- [ ] UX-005 Selected candidate sees correct offer, amount and action.
- [ ] UX-006 Payment pending shows canonical amount/status, retry and support.
- [ ] UX-007 Payment rejection shows reason and allowed resubmission path.
- [ ] UX-008 Enrolled candidate reaches correct course/roadmap/mentor.
- [ ] UX-009 Empty catalogue/search has useful empty state and recovery link.
- [ ] UX-010 Mobile critical journey has no blocked control or clipped content.

### Security / authorization
- [ ] SEC-001 Intern A cannot read Intern B application.
- [ ] SEC-002 Intern A cannot read Intern B receipt/CV/task/messages.
- [ ] SEC-003 Mentor cannot approve payment or stipend absent explicit role permission.
- [ ] SEC-004 Intern cannot invoke admin action.
- [ ] SEC-005 Shared email on distinct accounts does not disclose data.
- [ ] SEC-006 Unauthenticated direct private-file URL denied.
- [ ] SEC-007 Expired session mutation rejected and user can recover safely.
- [ ] SEC-008 Missing webhook secret fails closed.
- [ ] SEC-009 Missing internal sync secret disables/fails closed.
- [ ] SEC-010 Path traversal rejected.

---

## 4. Repository agent execution protocol (resume-safe)

The local coding agent must execute in this order and update progress after every task/PR.

### 4.1 Files to maintain
- `.agent/QA_REMEDIATION_PROGRESS.json` — machine-readable authoritative task status.
- `.agent/QA_REMEDIATION_CURRENT_PHASE.md` — current phase, blockers and exact next action.
- `.agent/QA_REMEDIATION_BUG_REGISTER.md` — each defect with reproduction/evidence/owner/priority.
- `.agent/QA_REMEDIATION_DECISIONS.md` — product/security/architecture decisions and approver.
- `.agent/QA_REMEDIATION_CHANGELOG.md` — append-only dated changes.
- `docs/qa/` — test plans, route inventory, deployment topology and evidence summaries (no secrets/PII).

### 4.2 Status vocabulary
`NOT_STARTED`, `INVESTIGATING`, `CONFIRMED`, `IN_PROGRESS`, `IN_REVIEW`, `BLOCKED`, `FIXED_PENDING_TEST`, `VERIFIED`, `ACCEPTED`, `WONT_FIX_APPROVED`.

Do not use `COMPLETE` for a phase until every required task is `ACCEPTED` or formally `WONT_FIX_APPROVED`, all phase tests pass, P0 count is zero, and a reviewer signs the gate.

### 4.3 Per-task record
Each task must record:
- ID, priority, phase, status, owner, affected paths.
- Reproduction steps and expected/actual result.
- Root cause, impact and data/security/financial boundary.
- Fix commit/PR and exact SHA.
- Test command, environment, test data ID, timestamp and result.
- Logs/screenshots/CI link with secrets and personal data redacted.
- Rollback approach and residual risk.

### 4.4 Agent loop
1. Read this plan and progress JSON.
2. Confirm branch/HEAD/status and fetch latest changes.
3. Revalidate one task against current code; if stale, mark `WONT_FIX_APPROVED` only with evidence/reviewer.
4. Reproduce defect with a failing test where feasible.
5. Implement minimal fix plus regression test.
6. Run focused test, relevant suite, then all required suites for phase.
7. Review diff for scope, secrets, migrations, generated files and unintended behavior.
8. Commit on a dedicated branch; open PR; do not merge/deploy without approval.
9. Update progress, bug register, changelog and current phase with evidence.
10. Continue to next task only when dependencies/gates permit.

### 4.5 When blocked
Do not guess. Record what exact access/credential/environment is missing, the test that cannot run, a safe local substitute, and who must provide the missing access. Never request secrets in chat or commit them; use a secrets manager or masked environment variables.

---

## 5. Progress JSON starter

Create `.agent/QA_REMEDIATION_PROGRESS.json` from this schema and populate actual task entries as work begins:

```json
{
  "project": "DBERT Website + LMS QA Remediation",
  "repository": "DBERT-INDIA/dbert-website-lms",
  "audit_date": "2026-11-26",
  "baseline_branch": "main",
  "baseline_sha": "RECORD_AT_EXECUTION",
  "current_phase": 0,
  "overall_status": "INVESTIGATING",
  "p0_open": 0,
  "p1_open": 0,
  "last_updated": null,
  "tasks": {
    "QA-001": {"status": "CONFIRMED", "priority": "P0", "phase": 1, "evidence": "apps/portal/.env.production.sample; rotate credential and inspect history", "owner": null, "pr": null, "verified_sha": null},
    "QA-002": {"status": "CONFIRMED", "priority": "P0", "phase": 1, "evidence": "SMTP sample config conflicts with mailer-only sign-off; trace runtime", "owner": null, "pr": null, "verified_sha": null},
    "QA-003": {"status": "CONFIRMED", "priority": "P0", "phase": 2, "evidence": "apps/portal/routes/payment.py; validate payment intent binding", "owner": null, "pr": null, "verified_sha": null},
    "QA-004": {"status": "CONFIRMED", "priority": "P0", "phase": 2, "evidence": "apps/portal/routes/payment.py; state transition and price persistence", "owner": null, "pr": null, "verified_sha": null},
    "QA-005": {"status": "CONFIRMED", "priority": "P0", "phase": 1, "evidence": "apps/portal/tests/conftest.py; broad CSRF exemption mutation", "owner": null, "pr": null, "verified_sha": null},
    "QA-006": {"status": "CONFIRMED", "priority": "P1", "phase": 0, "evidence": "nginx.conf vs internship.service vs deploy_ec2.sh", "owner": null, "pr": null, "verified_sha": null},
    "QA-007": {"status": "CONFIRMED", "priority": "P1", "phase": 8, "evidence": "Historical sign-off not demonstrated for current deployed SHA", "owner": null, "pr": null, "verified_sha": null},
    "QA-008": {"status": "CONFIRMED", "priority": "P1", "phase": 5, "evidence": "Public fee/deposit/program wording differs by entry page", "owner": null, "pr": null, "verified_sha": null},
    "QA-009": {"status": "INVESTIGATING", "priority": "P1", "phase": 5, "evidence": "Expand E2E coverage to real Postgres/provider/browser journeys", "owner": null, "pr": null, "verified_sha": null},
    "QA-010": {"status": "INVESTIGATING", "priority": "P1", "phase": 6, "evidence": "Trace frontend source and clean build pipeline", "owner": null, "pr": null, "verified_sha": null}
  },
  "phase_gates": {
    "0": "OPEN", "1": "OPEN", "2": "OPEN", "3": "OPEN", "4": "OPEN", "5": "OPEN", "6": "OPEN", "7": "OPEN", "8": "OPEN"
  },
  "blockers": [],
  "last_action": "Revalidate initial audit findings against current source and production deployment before changes"
}
```

---

## 6. Definition of platform QA completion

The website and LMS are eligible for a clean QA sign-off only when:

1. All P0/P1 issues are fixed or formally risk-accepted with an approved workaround (P0 cannot be risk-accepted for a release that handles live payments/private applicant data).
2. Every public CTA and internal navigation target resolves to a functioning destination.
3. Every mutating endpoint has validated input, authorization, CSRF/signature policy, idempotency where relevant and observable failure behavior.
4. Payments, enrollments, refunds and stipends reconcile exactly and survive retry, concurrency and provider outages.
5. Candidate, intern, mentor, company, staff and admin permissions are verified horizontally and vertically.
6. Email, webhook, cron, queue and external integrations have durable failure/retry/reconciliation behavior.
7. Critical user journeys pass on supported desktop/mobile browsers at responsive breakpoints.
8. Production PostgreSQL migration, backup restore, rollback and operational runbooks are verified.
9. Release evidence names the exact reviewed source SHA and deployed artifact SHA.
10. QA, Engineering, Product and Operations/Finance approvals are recorded against that same release candidate.

**Final rule:** “Nothing is failing” is not provable as an absolute. The engineering goal is zero known P0/P1 defects, comprehensive coverage of critical paths, reliable detection/recovery for unanticipated failures, and evidence tied to the exact deployed build.
