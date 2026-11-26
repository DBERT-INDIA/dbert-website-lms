"""
routes/payment.py - Canonical Payment Gateway, Intent & Webhook Routing Blueprint
Fulfills Phase 23 (Monolith Modularization) & QA Phase 2 Financial Integrity

Endpoints:
- GET  /api/payment/status
- POST /api/payment/razorpay/create-order
- POST /api/payment/razorpay/verify-payment
- POST /api/payment/razorpay/webhook
"""
import json
import sqlite3
import uuid
from flask import Blueprint, jsonify, request
from services.payment_service import PaymentService
from services.auth_service import AuthService
from app import (
    get_db, clean_text, get_client_ip, log_abuse, log_error, log_info,
    now_str, make_batch_label, send_enrollment_confirmation_email,
    transition_application, STATUS_ENROLLED, STATUS_ACCEPTED,
    STATUS_PAID_ENROLLED, ApplicationStateMachineError,
    UPI_AMOUNT, PAID_PROGRAM_AMOUNT, razorpay_client,
)

payment_bp = Blueprint("payment", __name__)

_ALREADY_SETTLED_APP_STATUSES = {STATUS_ENROLLED, STATUS_ACCEPTED, STATUS_PAID_ENROLLED}


def _enqueue_payment_outbox(conn, intent_id: str, email: str, product_type: str, amount_paise: int, order_id: str, payment_id: str) -> None:
    try:
        from services.outbox_service import enqueue_outbox_event, EVENT_PAYMENT_SUBMITTED
        enqueue_outbox_event(
            conn,
            event_type=EVENT_PAYMENT_SUBMITTED,
            aggregate_type="payment_intent",
            aggregate_id=intent_id,
            payload={
                "intent_id": intent_id,
                "email": email,
                "product_type": product_type,
                "amount_paise": amount_paise,
                "order_id": order_id,
                "payment_id": payment_id,
                "status": "paid",
            },
        )
    except Exception as oe:
        log_error("outbox-payment", oe)


def _settle_intent_and_business_state(
    conn,
    *,
    intent_row,
    order_id: str,
    payment_id: str,
    signature: str,
    joining_date: str = "",
    domain: str = "",
    req_id: str = "",
    actor: str = "razorpay_gateway",
) -> tuple[bool, int, dict]:
    """Atomically settles enrollment/deposit/course/verification for a verified payment intent.
    Returns (ok, http_status, response_dict).
    """
    email = (intent_row["email"] or "").strip().lower()
    product_type = intent_row["product_type"]
    product_id = intent_row["product_id"]
    intent_id = intent_row["intent_id"]
    joining_date = joining_date or (intent_row["joining_date"] or "")
    domain = domain or (intent_row["domain"] or "")
    now = now_str()

    # Global duplicate Razorpay payment guard
    existing_pay = conn.execute(
        "SELECT id FROM enrollments WHERE razorpay_payment_id = ? "
        "UNION SELECT id FROM post_hire_deposits WHERE razorpay_payment_id = ? "
        "UNION SELECT id FROM course_payments WHERE razorpay_payment_id = ?",
        (payment_id, payment_id, payment_id),
    ).fetchone()
    if existing_pay:
        if intent_row["status"] != "paid":
            PaymentService.mark_intent_status(conn, intent_id, "paid")
            conn.commit()
        return True, 200, {"status": "success", "message": "Payment already processed.", "redirect": "/portal"}

    acct = conn.execute("SELECT * FROM intern_accounts WHERE LOWER(email)=LOWER(?) LIMIT 1", (email,)).fetchone()
    if not acct:
        return False, 404, {"status": "error", "message": "Intern account not found."}

    app_row = None
    if intent_row["application_id"]:
        app_row = conn.execute("SELECT * FROM applications WHERE id=? LIMIT 1", (intent_row["application_id"],)).fetchone()
    if not app_row:
        app_row = conn.execute("SELECT * FROM applications WHERE LOWER(email)=LOWER(?) ORDER BY id DESC LIMIT 1", (email,)).fetchone()

    expected_inr = int((intent_row["expected_amount_paise"] or 0) // 100)

    if product_type == "security_deposit":
        batch_label = make_batch_label(joining_date) if joining_date else ""
        domain_to_save = domain or (app_row["domain"] if app_row else acct["domain"] or "")
        amt_inr = expected_inr or int(UPI_AMOUNT)
        try:
            conn.execute(
                """
                INSERT INTO enrollments (
                    application_id, intern_id, timestamp, name, email, phone, city, college,
                    course, semester, year_of_passing, domain, joining_date,
                    batch_label, payment_screenshot, payment_status, product,
                    amount, amount_paid, deposit_paid,
                    razorpay_order_id, razorpay_payment_id, razorpay_signature, payment_intent_id
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'razorpay_verified', 'Accepted', 'free_deposit', ?, ?, 1, ?, ?, ?, ?)
                """,
                (
                    app_row["id"] if app_row else None, acct["id"], now, acct["name"], email,
                    acct["phone"], acct["city"], acct["college"], acct["course"],
                    acct["semester"], acct["year_of_passing"], domain_to_save,
                    joining_date, batch_label, amt_inr, amt_inr,
                    order_id, payment_id, signature, intent_id,
                ),
            )
        except sqlite3.IntegrityError:
            conn.rollback()
            return True, 200, {"status": "success", "message": "Payment already processed.", "redirect": "/portal"}

        if app_row and app_row["status"] not in _ALREADY_SETTLED_APP_STATUSES:
            try:
                transition_application(
                    conn=conn,
                    application_id=app_row["id"],
                    target_status=STATUS_ENROLLED,
                    actor=actor,
                    actor_role="system",
                    reason="Security deposit verified online via Razorpay",
                    request_id=req_id,
                )
            except ApplicationStateMachineError as sme:
                conn.rollback()
                PaymentService.mark_intent_status(conn, intent_id, "reconciliation_required")
                PaymentService.record_payment_event(
                    conn,
                    f"pay_{payment_id}",
                    "payment.reconciliation_required",
                    order_id,
                    payment_id,
                    {"intent_id": intent_id, "error": str(sme)},
                    status="reconciliation_required",
                    commit=False,
                )
                conn.commit()
                log_error("razorpay_state_reconcile", sme)
                return False, 409, {
                    "status": "reconciliation_required",
                    "message": "Payment captured at gateway but application state requires manual reconciliation.",
                    "intent_id": intent_id,
                }

        PaymentService.mark_intent_status(conn, intent_id, "paid")
        PaymentService.record_payment_event(
            conn, f"pay_{payment_id}", "payment.accepted", order_id, payment_id,
            {"intent_id": intent_id, "product_type": product_type}, commit=False,
        )
        _enqueue_payment_outbox(conn, intent_id, email, product_type, int(intent_row["expected_amount_paise"]), order_id, payment_id)
        conn.commit()
        try:
            send_enrollment_confirmation_email(acct["name"], email, domain_to_save, joining_date)
        except Exception as em_err:
            log_error("razorpay_email", em_err)
        return True, 200, {"status": "success", "message": "Security deposit verified! Welcome to DBERT.", "redirect": "/portal", "intent_id": intent_id}

    elif product_type in ("paid_program", "fellowship", "balance_1500", "accelerate", "launchpad"):
        batch_label = make_batch_label(joining_date) if joining_date else ""
        domain_to_save = domain or (app_row["domain"] if app_row else acct["domain"] or "")
        amt_inr = expected_inr or int(PAID_PROGRAM_AMOUNT)
        prod_slug = "paid_program" if product_type in ("paid_program", "fellowship", "balance_1500") else product_type
        try:
            conn.execute(
                """
                INSERT INTO enrollments (
                    application_id, intern_id, timestamp, name, email, phone, city, college,
                    course, semester, year_of_passing, domain, joining_date,
                    batch_label, payment_screenshot, payment_status, product,
                    amount, amount_paid, deposit_paid, balance_paid,
                    razorpay_order_id, razorpay_payment_id, razorpay_signature, payment_intent_id
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'razorpay_verified', 'Accepted', ?, ?, ?, 1, 1, ?, ?, ?, ?)
                """,
                (
                    app_row["id"] if app_row else None, acct["id"], now, acct["name"], email,
                    acct["phone"], acct["city"], acct["college"], acct["course"],
                    acct["semester"], acct["year_of_passing"], domain_to_save,
                    joining_date, batch_label, prod_slug, amt_inr, amt_inr,
                    order_id, payment_id, signature, intent_id,
                ),
            )
        except sqlite3.IntegrityError:
            conn.rollback()
            return True, 200, {"status": "success", "message": "Payment already processed.", "redirect": "/portal"}

        if app_row and app_row["status"] not in _ALREADY_SETTLED_APP_STATUSES:
            try:
                transition_application(
                    conn=conn,
                    application_id=app_row["id"],
                    target_status=STATUS_PAID_ENROLLED,
                    actor=actor,
                    actor_role="system",
                    reason="Paid program seat confirmed online via Razorpay",
                    request_id=req_id,
                )
            except ApplicationStateMachineError as sme:
                conn.rollback()
                PaymentService.mark_intent_status(conn, intent_id, "reconciliation_required")
                PaymentService.record_payment_event(
                    conn,
                    f"pay_{payment_id}",
                    "payment.reconciliation_required",
                    order_id,
                    payment_id,
                    {"intent_id": intent_id, "error": str(sme)},
                    status="reconciliation_required",
                    commit=False,
                )
                conn.commit()
                log_error("razorpay_paid_reconcile", sme)
                return False, 409, {
                    "status": "reconciliation_required",
                    "message": "Payment captured at gateway but application state requires manual reconciliation.",
                    "intent_id": intent_id,
                }

        PaymentService.mark_intent_status(conn, intent_id, "paid")
        PaymentService.record_payment_event(
            conn, f"pay_{payment_id}", "payment.accepted", order_id, payment_id,
            {"intent_id": intent_id, "product_type": product_type}, commit=False,
        )
        _enqueue_payment_outbox(conn, intent_id, email, product_type, int(intent_row["expected_amount_paise"]), order_id, payment_id)
        conn.commit()
        try:
            send_enrollment_confirmation_email(acct["name"], email, domain_to_save, joining_date)
        except Exception as em_err:
            log_error("razorpay_email", em_err)
        return True, 200, {"status": "success", "message": "Paid program payment confirmed!", "redirect": "/portal", "intent_id": intent_id}

    elif product_type in ("verification_299", "certification_verification"):
        conn.execute("UPDATE intern_certificates SET tier='verified' WHERE LOWER(email)=LOWER(?)", (email,))
        conn.execute("UPDATE intern_accounts SET stipend_verified=1 WHERE id=?", (acct["id"],))
        PaymentService.mark_intent_status(conn, intent_id, "paid")
        PaymentService.record_payment_event(
            conn, f"pay_{payment_id}", "payment.accepted", order_id, payment_id,
            {"intent_id": intent_id, "product_type": product_type}, commit=False,
        )
        _enqueue_payment_outbox(conn, intent_id, email, product_type, int(intent_row["expected_amount_paise"]), order_id, payment_id)
        conn.commit()
        return True, 200, {"status": "success", "message": "Credential verification unlocked!", "redirect": "/portal", "intent_id": intent_id}

    elif product_type == "post_hire_deposit":
        try:
            conn.execute(
                """
                INSERT INTO post_hire_deposits (
                    post_application_id, intern_id, post_id, amount,
                    payment_screenshot, status, admin_note,
                    created_at, updated_at,
                    razorpay_order_id, razorpay_payment_id, razorpay_signature
                ) VALUES (?, ?, 0, 499, 'razorpay_verified', 'verified', 'Auto-verified via Razorpay', ?, ?, ?, ?, ?)
                """,
                (product_id, acct["id"], now, now, order_id, payment_id, signature),
            )
        except sqlite3.IntegrityError:
            conn.rollback()
            return True, 200, {"status": "success", "message": "Payment already processed.", "redirect": "/portal"}
        PaymentService.mark_intent_status(conn, intent_id, "paid")
        PaymentService.record_payment_event(
            conn, f"pay_{payment_id}", "payment.accepted", order_id, payment_id,
            {"intent_id": intent_id, "product_type": product_type}, commit=False,
        )
        _enqueue_payment_outbox(conn, intent_id, email, product_type, int(intent_row["expected_amount_paise"]), order_id, payment_id)
        conn.commit()
        return True, 200, {"status": "success", "message": "Post-hire guarantee deposit received.", "redirect": "/portal", "intent_id": intent_id}

    elif product_type == "course":
        course = conn.execute("SELECT id, title, price_inr FROM courses WHERE id=?", (product_id,)).fetchone()
        try:
            conn.execute(
                """
                INSERT INTO course_payments (
                    intern_id, course_id, course_title, amount,
                    payment_screenshot, status, admin_note,
                    created_at, updated_at,
                    razorpay_order_id, razorpay_payment_id, razorpay_signature
                ) VALUES (?, ?, ?, ?, 'razorpay_verified', 'verified', 'Auto-verified via Razorpay', ?, ?, ?, ?, ?)
                """,
                (
                    acct["id"], product_id, course["title"] if course else "",
                    course["price_inr"] if course else expected_inr, now, now, order_id, payment_id, signature,
                ),
            )
        except sqlite3.IntegrityError:
            conn.rollback()
            return True, 200, {"status": "success", "message": "Payment already processed.", "redirect": f"/courses/{product_id}"}
        PaymentService.mark_intent_status(conn, intent_id, "paid")
        PaymentService.record_payment_event(
            conn, f"pay_{payment_id}", "payment.accepted", order_id, payment_id,
            {"intent_id": intent_id, "product_type": product_type}, commit=False,
        )
        _enqueue_payment_outbox(conn, intent_id, email, product_type, int(intent_row["expected_amount_paise"]), order_id, payment_id)
        conn.commit()
        return True, 200, {"status": "success", "message": "Course purchase verified.", "redirect": f"/courses/{product_id}", "intent_id": intent_id}

    return False, 400, {"status": "error", "message": "Unknown product type"}


@payment_bp.route("/api/payment/status", methods=["GET"])
def api_payment_status():
    """Returns payment gateway operational configuration status."""
    return jsonify({
        "status": "success",
        "gateway_enabled": PaymentService.is_enabled(),
        "config": PaymentService.get_client_config(),
    })


@payment_bp.route("/api/payment/razorpay/create-order", methods=["POST"])
def api_razorpay_create_order():
    """Server-side order & payment_intent creation for Razorpay with authoritative pricing."""
    try:
        if not PaymentService.is_enabled():
            return jsonify({
                "status": "error",
                "message": "Razorpay online payments are currently unavailable. Please use the UPI QR code fallback.",
            }), 503

        with get_db() as conn:
            user = AuthService.require_role(conn, "intern")
            if not user:
                return jsonify({"status": "error", "message": "Unauthorized"}), 401

            data = request.get_json(silent=True) or {}
            product_type = clean_text(data.get("product_type", "security_deposit"))
            product_id = data.get("product_id")
            joining_date = clean_text(data.get("joining_date"))
            domain = clean_text(data.get("domain"))

            app_row = conn.execute(
                "SELECT id, domain FROM applications WHERE LOWER(email)=LOWER(?) ORDER BY id DESC LIMIT 1",
                (user["email"],),
            ).fetchone()

            order = PaymentService.create_payment_order(
                conn,
                product_type,
                product_id,
                user["id"],
                user["email"],
                application_id=app_row["id"] if app_row else None,
                domain=domain or (app_row["domain"] if app_row else None),
                joining_date=joining_date or None,
            )
            return jsonify({"status": "success", **order})
    except PermissionError as pe:
        return jsonify({"status": "error", "message": str(pe)}), 403
    except ValueError as ve:
        return jsonify({"status": "error", "message": str(ve)}), 400
    except Exception as e:
        log_error("razorpay_create_order", e)
        return jsonify({"status": "error", "message": "An error occurred creating payment order"}), 500


@payment_bp.route("/api/payment/razorpay/verify-payment", methods=["POST"])
def api_razorpay_verify_payment():
    """Verifies HMAC signature, validates intent ownership/expiry/amount, and settles state atomically."""
    try:
        with get_db() as conn:
            user = AuthService.require_role(conn, "intern")
        if not user:
            return jsonify({"status": "error", "message": "Unauthorized"}), 401

        data = request.get_json(silent=True) or {}
        order_id = clean_text(data.get("razorpay_order_id"))
        payment_id = clean_text(data.get("razorpay_payment_id"))
        signature = clean_text(data.get("razorpay_signature"))
        joining_date = clean_text(data.get("joining_date"))
        domain = clean_text(data.get("domain"))
        req_id = request.headers.get("X-Request-ID", str(uuid.uuid4()))

        if not (order_id and payment_id and signature):
            return jsonify({"status": "error", "message": "Missing payment verification parameters"}), 400

        if not PaymentService.verify_payment_signature(order_id, payment_id, signature):
            log_abuse(get_client_ip(), "/api/payment/razorpay/verify-payment", f"sig_mismatch:{payment_id}", "invalid_signature", user["email"])
            return jsonify({"status": "error", "message": "Payment verification failed: invalid signature"}), 400

        with get_db() as conn:
            if PaymentService.is_payment_processed(conn, payment_id):
                return jsonify({"status": "success", "message": "Payment already processed.", "redirect": "/portal"})

            intent_row = PaymentService.get_intent_by_order(conn, order_id)
            if not intent_row:
                return jsonify({"status": "error", "message": "Unknown or unissued payment order."}), 404

            ok, status_code, err_msg = PaymentService.validate_intent_for_settlement(
                intent_row,
                expected_email=user["email"],
                expected_intern_id=user["id"],
                paid_amount_paise=data.get("amount"),
                check_expiry=True,
            )
            if not ok:
                return jsonify({"status": "error", "message": err_msg}), status_code

            _, http_code, body = _settle_intent_and_business_state(
                conn,
                intent_row=intent_row,
                order_id=order_id,
                payment_id=payment_id,
                signature=signature,
                joining_date=joining_date,
                domain=domain,
                req_id=req_id,
                actor="razorpay_gateway",
            )
            return jsonify(body), http_code
    except Exception as e:
        log_error("razorpay_verify", e)
        return jsonify({"status": "error", "message": "Payment processing error"}), 500


@payment_bp.route("/api/payment/razorpay/webhook", methods=["POST"])
def api_razorpay_webhook():
    """Fail-closed idempotent webhook handler for asynchronous Razorpay lifecycle events."""
    try:
        sig = request.headers.get("X-Razorpay-Signature", "")
        raw_body = request.data

        _, _, webhook_sec = razorpay_client.get_razorpay_keys()
        if not webhook_sec:
            log_abuse(get_client_ip(), "/api/payment/razorpay/webhook", "missing_webhook_sec", "webhook_sec_unset")
            return jsonify({"status": "error", "message": "RAZORPAY_WEBHOOK_SECRET is not configured."}), 500

        if not PaymentService.verify_webhook_signature(raw_body, sig):
            log_abuse(get_client_ip(), "/api/payment/razorpay/webhook", "bad_webhook_sig", "signature_mismatch")
            return jsonify({"status": "error", "message": "Invalid webhook signature"}), 400

        payload = json.loads(raw_body.decode("utf-8")) if raw_body else {}
        event_id = payload.get("event_id") or payload.get("id") or str(uuid.uuid4())
        event_type = payload.get("event", "unknown")

        payment_entity = (payload.get("payload") or {}).get("payment", {}).get("entity") or {}
        order_entity = (payload.get("payload") or {}).get("order", {}).get("entity") or {}
        payment_id = clean_text(payment_entity.get("id", ""))
        order_id = clean_text(payment_entity.get("order_id") or order_entity.get("id") or "")
        paid_amount = payment_entity.get("amount")

        with get_db() as conn:
            acquired = PaymentService.try_acquire_event(
                conn, event_id, event_type, order_id, payment_id, payload, status="processing"
            )
            if not acquired:
                return jsonify({"status": "ok", "message": "Duplicate event ignored"}), 200

            intent_row = PaymentService.get_intent_by_order(conn, order_id) if order_id else None

            if event_type in ("payment.captured", "order.paid") and intent_row:
                ok, err_code, err_msg = PaymentService.validate_intent_for_settlement(
                    intent_row,
                    paid_amount_paise=paid_amount,
                    check_expiry=False,
                )
                if not ok:
                    PaymentService.mark_intent_status(conn, intent_row["intent_id"], "reconciliation_required")
                    PaymentService.record_payment_event(
                        conn, event_id, event_type, order_id, payment_id,
                        {"error": err_msg, "code": err_code}, status="reconciliation_required", commit=False,
                    )
                    conn.commit()
                    return jsonify({"status": "reconciliation_required", "message": err_msg}), 409

                if intent_row["status"] != "paid" and payment_id:
                    settled, _, _ = _settle_intent_and_business_state(
                        conn,
                        intent_row=intent_row,
                        order_id=order_id,
                        payment_id=payment_id,
                        signature="webhook_verified",
                        req_id=event_id,
                        actor="razorpay_webhook",
                    )
                    if not settled:
                        PaymentService.record_payment_event(
                            conn, event_id, event_type, order_id, payment_id, payload,
                            status="reconciliation_required", commit=True,
                        )
                        return jsonify({"status": "reconciliation_required"}), 200

            elif event_type == "payment.failed" and intent_row:
                # Out-of-order guard: never downgrade an already captured/reconciliation/refunded intent
                if intent_row["status"] not in ("paid", "reconciliation_required", "refunded"):
                    PaymentService.mark_intent_status(conn, intent_row["intent_id"], "failed")

            elif event_type in ("payment.refunded", "refund.created", "refund.processed"):
                if intent_row:
                    PaymentService.mark_intent_status(conn, intent_row["intent_id"], "refunded")
                if payment_id:
                    conn.execute(
                        "UPDATE enrollments SET payment_status='Refunded', updated_at=? WHERE razorpay_payment_id=?",
                        (now_str(), payment_id),
                    )
                    conn.execute(
                        "UPDATE post_hire_deposits SET status='refunded', refunded_at=?, updated_at=? WHERE razorpay_payment_id=?",
                        (now_str(), now_str(), payment_id),
                    )
                elif order_id:
                    conn.execute(
                        "UPDATE enrollments SET payment_status='Refunded', updated_at=? WHERE razorpay_order_id=?",
                        (now_str(), order_id),
                    )

            PaymentService.record_payment_event(
                conn, event_id, event_type, order_id, payment_id, payload, status="processed", commit=False
            )
            conn.commit()

        log_info("razorpay_webhook_event", f"Processed event {event_type} id={event_id}")
        return jsonify({"status": "ok"}), 200
    except Exception as e:
        log_error("razorpay_webhook", e)
        return jsonify({"status": "error", "message": "Webhook error"}), 500
