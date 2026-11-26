"""
Phase 2 Financial Integrity, Payment Intent & Concurrency Suite
Covers: QA-003, QA-004, P2-001..P2-016, SF-004, SF-007..009, SF-011
"""
import hashlib
import hmac
import json
import os
import threading
from datetime import datetime, timedelta
from unittest.mock import patch

import pytest

from app import app, get_db, debit_referral_coins
from services.payment_service import PaymentService
from tests.conftest import csrf_headers, login_as_intern, seed_intern


def _sign_payment(order_id: str, payment_id: str, secret: str) -> str:
    msg = f"{order_id}|{payment_id}".encode("utf-8")
    return hmac.new(secret.encode("utf-8"), msg, hashlib.sha256).hexdigest()


def _sign_webhook(raw_bytes: bytes, secret: str) -> str:
    return hmac.new(secret.encode("utf-8"), raw_bytes, hashlib.sha256).hexdigest()


@pytest.fixture
def fin_setup(app_client, monkeypatch):
    client, db_path = app_client
    os.environ["DB_FILE"] = db_path
    monkeypatch.setenv("RAZORPAY_KEY_ID", "rzp_test_phase2")
    monkeypatch.setenv("RAZORPAY_KEY_SECRET", "rzp_sec_phase2")
    monkeypatch.setenv("RAZORPAY_WEBHOOK_SECRET", "whsec_phase2")
    monkeypatch.setenv("RAZORPAY_ENABLED", "1")
    monkeypatch.setenv("INTERNAL_SYNC_SECRET", "test-sync-secret-phase2")

    # Ensure module-level INTERNAL_SYNC_SECRET reflects test override cleanly
    import app as portal_app
    monkeypatch.setattr(portal_app, "INTERNAL_SYNC_SECRET", "test-sync-secret-phase2")

    i1 = seed_intern(db_path, "fin1@test.com", "TestPass123!", "Finance Intern One")
    i2 = seed_intern(db_path, "fin2@test.com", "TestPass123!", "Finance Intern Two")

    with get_db() as conn:
        now_s = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        for email, name, status in (
            ("fin1@test.com", "Finance Intern One", "Selected"),
            ("fin2@test.com", "Finance Intern Two", "Selected"),
        ):
            conn.execute(
                """
                INSERT INTO applications (
                    name, email, phone, city, college, course, semester,
                    year_of_passing, domain, why_join, status, created_at, updated_at
                ) VALUES (?, ?, '9876543210', 'Delhi', 'IIT', 'BTech', '6', '2026',
                          'AI Agent Development', 'Build systems', ?, ?, ?)
                ON CONFLICT(email, domain) DO UPDATE SET status=excluded.status, updated_at=excluded.updated_at
                """,
                (name, email, status, now_s, now_s),
            )
        conn.execute("UPDATE intern_accounts SET domain='AI Agent Development', signup_stage=3 WHERE id IN (?, ?)", (i1, i2))
        conn.commit()
    return client, db_path, i1, i2


def test_single_canonical_razorpay_blueprint_routes():
    rules = [r for r in app.url_map.iter_rules() if r.rule.startswith("/api/payment/razorpay/")]
    endpoints = {r.rule: r.endpoint for r in rules}
    assert len(rules) == 3, f"Expected 3 canonical Razorpay routes, found duplicate rules: {rules}"
    assert endpoints["/api/payment/razorpay/create-order"].startswith("payment.")
    assert endpoints["/api/payment/razorpay/verify-payment"].startswith("payment.")
    assert endpoints["/api/payment/razorpay/webhook"].startswith("payment.")


def test_canonical_upi_amount_default_and_tampered_client_price_ignored(fin_setup):
    client, db_path, _, _ = fin_setup
    assert PaymentService.UPI_AMOUNT == 499

    login_as_intern(client, db_path, "fin1@test.com", "TestPass123!")
    with patch("services.payment_service.rzp_create_order") as mock_create:
        mock_create.return_value = {
            "order_id": "order_p2_tamper",
            "amount": 49900,
            "currency": "INR",
            "key_id": "rzp_test_phase2",
        }
        res = client.post(
            "/api/payment/razorpay/create-order",
            json={"product_type": "security_deposit", "amount": 1, "amount_inr": 1},
            headers=csrf_headers(client),
        )
        assert res.status_code == 200
        body = res.get_json()
        assert body["amount"] == 49900
        assert body["intent_id"].startswith("pi_")
        mock_create.assert_called_once()
        assert mock_create.call_args.kwargs["amount_inr"] == 499


def test_cross_user_hijack_expired_intent_and_amount_mismatch_rejected(fin_setup):
    client, db_path, i1, _ = fin_setup
    login_as_intern(client, db_path, "fin1@test.com", "TestPass123!")
    with patch("services.payment_service.rzp_create_order") as mock_create:
        mock_create.return_value = {
            "order_id": "order_p2_owner1",
            "amount": 49900,
            "currency": "INR",
            "key_id": "rzp_test_phase2",
        }
        res = client.post(
            "/api/payment/razorpay/create-order",
            json={"product_type": "security_deposit"},
            headers=csrf_headers(client),
        )
        assert res.status_code == 200

    # Victim user 2 attempts to verify user 1's order -> 403 Forbidden
    login_as_intern(client, db_path, "fin2@test.com", "TestPass123!")
    sig = _sign_payment("order_p2_owner1", "pay_p2_hijack", "rzp_sec_phase2")
    hijack = client.post(
        "/api/payment/razorpay/verify-payment",
        json={
            "razorpay_order_id": "order_p2_owner1",
            "razorpay_payment_id": "pay_p2_hijack",
            "razorpay_signature": sig,
        },
        headers=csrf_headers(client),
    )
    assert hijack.status_code == 403

    # Owner tries tampered underpayment amount -> 400
    login_as_intern(client, db_path, "fin1@test.com", "TestPass123!")
    bad_amt = client.post(
        "/api/payment/razorpay/verify-payment",
        json={
            "razorpay_order_id": "order_p2_owner1",
            "razorpay_payment_id": "pay_p2_lowamt",
            "razorpay_signature": _sign_payment("order_p2_owner1", "pay_p2_lowamt", "rzp_sec_phase2"),
            "amount": 100,
        },
        headers=csrf_headers(client),
    )
    assert bad_amt.status_code == 400

    # Expired intent -> 400
    with get_db() as conn:
        past = (datetime.now() - timedelta(minutes=60)).strftime("%Y-%m-%d %H:%M:%S")
        conn.execute("UPDATE payment_intents SET expires_at=? WHERE provider_order_id='order_p2_owner1'", (past,))
        conn.commit()
    expired_res = client.post(
        "/api/payment/razorpay/verify-payment",
        json={
            "razorpay_order_id": "order_p2_owner1",
            "razorpay_payment_id": "pay_p2_exp",
            "razorpay_signature": _sign_payment("order_p2_owner1", "pay_p2_exp", "rzp_sec_phase2"),
        },
        headers=csrf_headers(client),
    )
    assert expired_res.status_code == 400
    assert "expired" in expired_res.get_json()["message"].lower()


def test_verify_idempotency_and_invalid_state_rollback_reconciliation(fin_setup):
    client, db_path, _, _ = fin_setup
    login_as_intern(client, db_path, "fin1@test.com", "TestPass123!")

    # Create valid order for fin1
    with patch("services.payment_service.rzp_create_order") as mock_create:
        mock_create.return_value = {
            "order_id": "order_p2_ok",
            "amount": 49900,
            "currency": "INR",
            "key_id": "rzp_test_phase2",
        }
        res = client.post(
            "/api/payment/razorpay/create-order",
            json={"product_type": "security_deposit", "joining_date": "2026-12-07"},
            headers=csrf_headers(client),
        )
        assert res.status_code == 200

    sig_ok = _sign_payment("order_p2_ok", "pay_p2_ok", "rzp_sec_phase2")
    r1 = client.post(
        "/api/payment/razorpay/verify-payment",
        json={
            "razorpay_order_id": "order_p2_ok",
            "razorpay_payment_id": "pay_p2_ok",
            "razorpay_signature": sig_ok,
            "joining_date": "2026-12-07",
        },
        headers=csrf_headers(client),
    )
    assert r1.status_code == 200

    # Replay verify-payment -> idempotent 200 and strictly 1 enrollment row
    r2 = client.post(
        "/api/payment/razorpay/verify-payment",
        json={
            "razorpay_order_id": "order_p2_ok",
            "razorpay_payment_id": "pay_p2_ok",
            "razorpay_signature": sig_ok,
        },
        headers=csrf_headers(client),
    )
    assert r2.status_code == 200
    with get_db() as conn:
        cnt = conn.execute("SELECT COUNT(*) FROM enrollments WHERE razorpay_payment_id='pay_p2_ok'").fetchone()[0]
        assert cnt == 1

    # Invalid transition rollback check (Rejected application cannot settle silently)
    login_as_intern(client, db_path, "fin2@test.com", "TestPass123!")
    with get_db() as conn:
        conn.execute("UPDATE applications SET status='Rejected' WHERE LOWER(email)='fin2@test.com'")
        conn.commit()
    with patch("services.payment_service.rzp_create_order") as mock_create:
        mock_create.return_value = {
            "order_id": "order_p2_rej",
            "amount": 49900,
            "currency": "INR",
            "key_id": "rzp_test_phase2",
        }
        client.post(
            "/api/payment/razorpay/create-order",
            json={"product_type": "security_deposit"},
            headers=csrf_headers(client),
        )
    rej_verify = client.post(
        "/api/payment/razorpay/verify-payment",
        json={
            "razorpay_order_id": "order_p2_rej",
            "razorpay_payment_id": "pay_p2_rej",
            "razorpay_signature": _sign_payment("order_p2_rej", "pay_p2_rej", "rzp_sec_phase2"),
        },
        headers=csrf_headers(client),
    )
    assert rej_verify.status_code == 409
    with get_db() as conn:
        intent = conn.execute("SELECT status FROM payment_intents WHERE provider_order_id='order_p2_rej'").fetchone()
        enr_cnt = conn.execute("SELECT COUNT(*) FROM enrollments WHERE razorpay_payment_id='pay_p2_rej'").fetchone()[0]
        assert intent["status"] == "reconciliation_required"
        assert enr_cnt == 0


def test_webhook_fail_closed_capture_recovery_out_of_order_and_refund(fin_setup, monkeypatch):
    client, db_path, _, _ = fin_setup
    login_as_intern(client, db_path, "fin1@test.com", "TestPass123!")
    with patch("services.payment_service.rzp_create_order") as mock_create:
        mock_create.return_value = {
            "order_id": "order_p2_wh",
            "amount": 49900,
            "currency": "INR",
            "key_id": "rzp_test_phase2",
        }
        res = client.post(
            "/api/payment/razorpay/create-order",
            json={"product_type": "security_deposit"},
            headers=csrf_headers(client),
        )
        assert res.status_code == 200

    # 1. Missing secret must fail closed
    monkeypatch.delenv("RAZORPAY_WEBHOOK_SECRET", raising=False)
    cap_payload = {
        "event_id": "evt_p2_cap_1",
        "event": "payment.captured",
        "payload": {"payment": {"entity": {"id": "pay_p2_wh", "order_id": "order_p2_wh", "amount": 49900}}},
    }
    raw_cap = json.dumps(cap_payload).encode("utf-8")
    assert client.post("/api/payment/razorpay/webhook", data=raw_cap, content_type="application/json").status_code == 500

    # 2. Restored secret + capture recovers pending intent without browser verify
    monkeypatch.setenv("RAZORPAY_WEBHOOK_SECRET", "whsec_phase2")
    assert client.post(
        "/api/payment/razorpay/webhook",
        data=raw_cap,
        content_type="application/json",
        headers={"X-Razorpay-Signature": _sign_webhook(raw_cap, "whsec_phase2")},
    ).status_code == 200

    with get_db() as conn:
        assert conn.execute("SELECT status FROM payment_intents WHERE provider_order_id='order_p2_wh'").fetchone()["status"] == "paid"
        assert conn.execute("SELECT payment_status FROM enrollments WHERE razorpay_payment_id='pay_p2_wh'").fetchone()["payment_status"] == "Accepted"

    # 3. Stale out-of-order payment.failed NEVER downgrades paid state
    fail_payload = {
        "event_id": "evt_p2_fail_late",
        "event": "payment.failed",
        "payload": {"payment": {"entity": {"id": "pay_p2_wh", "order_id": "order_p2_wh"}}},
    }
    raw_fail = json.dumps(fail_payload).encode("utf-8")
    assert client.post(
        "/api/payment/razorpay/webhook",
        data=raw_fail,
        content_type="application/json",
        headers={"X-Razorpay-Signature": _sign_webhook(raw_fail, "whsec_phase2")},
    ).status_code == 200

    with get_db() as conn:
        assert conn.execute("SELECT status FROM payment_intents WHERE provider_order_id='order_p2_wh'").fetchone()["status"] == "paid"

    # 4. Refund marks intent & enrollment refunded
    ref_payload = {
        "event_id": "evt_p2_refund_1",
        "event": "payment.refunded",
        "payload": {"payment": {"entity": {"id": "pay_p2_wh", "order_id": "order_p2_wh"}}},
    }
    raw_ref = json.dumps(ref_payload).encode("utf-8")
    assert client.post(
        "/api/payment/razorpay/webhook",
        data=raw_ref,
        content_type="application/json",
        headers={"X-Razorpay-Signature": _sign_webhook(raw_ref, "whsec_phase2")},
    ).status_code == 200

    with get_db() as conn:
        assert conn.execute("SELECT status FROM payment_intents WHERE provider_order_id='order_p2_wh'").fetchone()["status"] == "refunded"
        assert conn.execute("SELECT payment_status FROM enrollments WHERE razorpay_payment_id='pay_p2_wh'").fetchone()["payment_status"] == "Refunded"


def test_manual_utr_uniqueness_and_internal_sync_idempotency(fin_setup):
    client, db_path, _, _ = fin_setup
    shared_utr = "998877665544"

    # Candidate 1 submits UTR via /enroll
    login_as_intern(client, db_path, "fin1@test.com", "TestPass123!")
    r1 = client.post(
        "/enroll",
        data={"joining_date": "2026-12-14", "utr": shared_utr, "domain": "AI Agent Development"},
        headers=csrf_headers(client),
    )
    assert r1.status_code == 200

    # Candidate 2 submitting same UTR must be rejected with 409
    login_as_intern(client, db_path, "fin2@test.com", "TestPass123!")
    r2 = client.post(
        "/enroll",
        data={"joining_date": "2026-12-14", "utr": shared_utr, "domain": "AI Agent Development"},
        headers=csrf_headers(client),
    )
    assert r2.status_code == 409

    # Internal sync idempotency on submission_id
    sync_payload = {
        "name": "Sync User",
        "email": "sync_p2@test.com",
        "phone": "9811122233",
        "domain": "AI Agent Development",
        "amount": 1500,
        "payment_type": "balance",
        "utr": "112233445566",
        "submission_id": "DBERT-ENR-P2TEST-001",
    }
    h = {"X-DBERT-Internal-Secret": "test-sync-secret-phase2"}
    s1 = client.post("/api/internal/enrollment-sync", json=sync_payload, headers=h)
    assert s1.status_code == 200
    s2 = client.post("/api/internal/enrollment-sync", json=sync_payload, headers=h)
    assert s2.status_code == 200
    assert s2.get_json().get("idempotent") is True


def test_coin_ledger_double_spend_and_overdraw_prevented(fin_setup):
    _, _, i1, _ = fin_setup
    with get_db() as conn:
        now_s = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        conn.execute(
            """
            INSERT INTO coin_ledger_mirror (intern_id, ledger_kind, delta, balance_after, reason, event_ts, idem_key, email)
            VALUES (?, 'referral', 500, 500, 'Referral bonus', ?, 'seed_ref_p2_1', 'fin1@test.com')
            """,
            (i1, now_s),
        )
        conn.commit()

        # Overdraw rejected
        assert debit_referral_coins(conn, i1, 600, "Overdraw attempt", 9001) is None
        # First valid withdrawal succeeds
        new_bal = debit_referral_coins(conn, i1, 300, "Valid payout", 9002)
        assert new_bal == 200
        # Replay same withdrawal_id is idempotently rejected
        assert debit_referral_coins(conn, i1, 100, "Duplicate payout id", 9002) is None
        # Remaining balance cannot be overdrawn
        assert debit_referral_coins(conn, i1, 250, "Second overdraw", 9003) is None
        conn.commit()


def test_concurrent_last_seat_race_single_winner(fin_setup):
    _, db_path, i1, i2 = fin_setup
    with get_db() as conn:
        conn.execute("INSERT OR IGNORE INTO companies (id, name, email) VALUES (1, 'Race Co', 'race@test.com')")
        conn.execute("INSERT OR REPLACE INTO cohorts (id, title, capacity, status, company_id) VALUES (987, 'Last Seat Cohort', 1, 'published', 1)")
        conn.execute("DELETE FROM cohort_enrollments WHERE cohort_id=987")
        conn.commit()

    results = []
    lock = threading.Lock()
    barrier = threading.Barrier(2)

    def _worker(email):
        with app.test_client() as local_client:
            login_as_intern(local_client, db_path, email, "TestPass123!")
            hdrs = csrf_headers(local_client)
            barrier.wait(timeout=5)
            resp = local_client.post("/cohorts/987/enroll", headers=hdrs)
            with lock:
                results.append(resp.status_code)

    t1 = threading.Thread(target=_worker, args=("fin1@test.com",))
    t2 = threading.Thread(target=_worker, args=("fin2@test.com",))
    t1.start()
    t2.start()
    t1.join(timeout=10)
    t2.join(timeout=10)

    assert sorted(results) == [200, 409], f"Expected exact 1 winner (200) and 1 full (409), got {results}"
