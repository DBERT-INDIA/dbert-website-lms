-- Tested idempotent Phase 2-4 + QA-011 PostgreSQL migration (validated on dbert_qa_staging)
-- Execute with postgres superuser before deploying qa/phase-8 branch to production dbert_lms.

SET search_path TO dbert_internship, public;

-- QA-011: Ensure dbert_user owns legacy backup table so pg_dump as dbert_user never fails LOCK TABLE
ALTER TABLE IF EXISTS dbert_internship.intern_articles_backup_20261114 OWNER TO dbert_user;

-- Phase 2: Server-authoritative payment_intents
CREATE TABLE IF NOT EXISTS payment_intents (
    id SERIAL PRIMARY KEY,
    intent_id TEXT UNIQUE NOT NULL,
    intern_id INTEGER,
    application_id INTEGER,
    email TEXT NOT NULL,
    product_type TEXT NOT NULL,
    product_id TEXT,
    expected_amount_paise INTEGER NOT NULL,
    currency TEXT DEFAULT 'INR',
    price_version TEXT DEFAULT '2026.11',
    provider TEXT DEFAULT 'razorpay',
    provider_order_id TEXT UNIQUE,
    domain TEXT,
    joining_date TEXT,
    status TEXT DEFAULT 'created',
    expires_at TEXT,
    created_at TEXT,
    updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_payment_intents_email ON payment_intents(email, status);
CREATE INDEX IF NOT EXISTS idx_payment_intents_order ON payment_intents(provider_order_id);

-- Phase 3: Immutable admin/mentor moderation audit trail
CREATE TABLE IF NOT EXISTS admin_audit_log (
    id SERIAL PRIMARY KEY,
    actor TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    old_value TEXT,
    new_value TEXT,
    reason TEXT,
    request_id TEXT,
    created_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_target ON admin_audit_log(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_actor ON admin_audit_log(actor, created_at);

-- Phase 2: Enrollment columns & partial unique settlement constraints (0 duplicates verified in staging)
ALTER TABLE enrollments ADD COLUMN IF NOT EXISTS payment_intent_id TEXT;
ALTER TABLE enrollments ADD COLUMN IF NOT EXISTS submission_id TEXT;
ALTER TABLE enrollments ADD COLUMN IF NOT EXISTS utr_number TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_enrollments_rzp_pay
    ON enrollments(razorpay_payment_id)
    WHERE razorpay_payment_id IS NOT NULL AND razorpay_payment_id != '';
CREATE UNIQUE INDEX IF NOT EXISTS idx_post_hire_rzp_pay
    ON post_hire_deposits(razorpay_payment_id)
    WHERE razorpay_payment_id IS NOT NULL AND razorpay_payment_id != '';
CREATE UNIQUE INDEX IF NOT EXISTS idx_course_pay_rzp_pay
    ON course_payments(razorpay_payment_id)
    WHERE razorpay_payment_id IS NOT NULL AND razorpay_payment_id != '';
CREATE UNIQUE INDEX IF NOT EXISTS idx_enrollments_utr_unique
    ON enrollments(utr)
    WHERE utr IS NOT NULL AND utr != '';
