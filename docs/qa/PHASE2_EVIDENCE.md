# Phase 2 Verification Evidence — Financial Integrity & Concurrency (`qa/phase-2`)

- **Closed Findings:** `QA-003`, `QA-004` (`P2-001`..`P2-016`, `SF-004`, `SF-007`..`SF-009`, `SF-011`)

## Changes Implemented
1. **Consolidated Canonical Razorpay Blueprint (`apps/portal/routes/payment.py`, `apps/portal/app.py`):**
   - Removed duplicate `/api/payment/razorpay/{create-order,verify-payment,webhook}` handlers from `apps/portal/app.py`.
   - `routes/payment.py` (`payment_bp`) is now the single registered handler for all 3 Razorpay API endpoints.
2. **Server-Authoritative Pricing & `payment_intents` (`apps/portal/services/payment_service.py`, `app.py`):**
   - Fixed `PaymentService.UPI_AMOUNT` default (`1000` -> `499`).
   - Added `payment_intents` table with unique `intent_id` / `provider_order_id`, expiry (`30m`), `expected_amount_paise`, `intern_id`, `application_id`, and `status`.
   - Enforced ownership (`403` on cross-user verification), expiry (`400`), and underpayment (`400`) validation.
3. **Atomicity, Rollback & Fail-Closed Webhooks (`routes/payment.py`, `app.py`):**
   - Removed silent `ApplicationStateMachineError` skip before commit; invalid transitions roll back enrollment creation and record `payment_intents.status = 'reconciliation_required'` (`409`).
   - Fail-closed Razorpay webhook: missing `RAZORPAY_WEBHOOK_SECRET` returns `500`; invalid HMAC returns `400`.
   - Atomic `payment_events` deduplication; `payment.captured` recovers pending intents; stale out-of-order `payment.failed` cannot downgrade settled (`paid` / `Accepted` / `refunded`) records; `payment.refunded` / `refund.created` transitions to `refunded`.
   - Bound `/enroll`, `/paid/enroll`, and `/api/internal/enrollment-sync` to `payment_intents` with `409` duplicate UTR enforcement and idempotent `submission_id` sync.
   - Added partial unique DB indexes on `razorpay_payment_id` and `utr`.
4. **Website Next.js API Binding (`apps/website/src/app/api/payments/*`):**
   - `create-order`: fails `500` if DB persistence fails (no orphaned order with silent warning).
   - `verify`: fails `404`/`500` if matching `enrollmentInquiry` is missing or DB lookup fails.
   - `webhook`: protects `paid`/`refunded` state against stale `payment.failed`, handles `payment.refunded`/`refund.processed`.

## Executed Verification Commands
- `pytest tests/test_payment_razorpay.py tests/security/test_phase2_concurrency.py tests/security/test_phase2_financial.py -q` -> **22 passed in 15.20s**
- `pytest tests/security/test_phase1_boundaries.py tests/test_all_stages_and_locks_v2.py -q` -> **15 passed in 10.49s**
