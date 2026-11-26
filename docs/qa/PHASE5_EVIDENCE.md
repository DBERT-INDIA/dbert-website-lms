# Phase 5 Verification Evidence — Website -> LMS Funnel, Receipts & Copy Parity (`qa/phase-5`)

- **Closed Findings:** `QA-008`, `QA-009` (`P5-001`..`P5-016`, `UX-001`..`UX-010`)

## Changes Implemented
1. **Two-Track Copy Parity (`apps/portal/templates/portal_offer_letter.html`, `portal_offer_print.html`, `app.py`):**
   - Replaced `"Fellowship Program Fee: ₹0 (Fully Sponsored)"` table row in offer letters with accurate `"LMS Cohort Access: Included with ₹499 Security Deposit · Optional direct Fellowship upgrade ₹1,999 (₹1,500 balance after deposit credit)"`.
   - Verified `/llms.txt`, `/`, and `/terms` consistently communicate zero free/₹0 track and canonical two-track pricing.
2. **Open-Redirect Hardening (`apps/portal/app.py`):**
   - Hardened `_safe_portal_next` to reject backslashes (`\`), control chars (`\r`, `\n`, `\t`), `/@`, scheme/netloc (`urlsplit`), accepting strictly safe relative paths.
3. **Journey & Receipt Parity (`tests/security/test_phase5_funnel_ux.py`, `test_offer_letter_portal.py`, `test_golden_journey.py`):**
   - Verified UTR payment acceptance dossier voucher emails include canonical `https://lms.dbert.in` URLs and zero `dbert.online` domains.
   - Isolated `test_offer_letter_portal.py` onto an ephemeral temporary SQLite DB and added `csrf_headers` / current stage assertions in `test_golden_journey.py`.

## Executed Verification Commands
- `pytest tests/security/test_phase5_funnel_ux.py tests/test_program_pricing_and_syllabi.py tests/test_offer_letter_portal.py tests/test_5_stage_lifecycle.py tests/test_golden_journey.py -q` -> **22 passed in 7.06s**
