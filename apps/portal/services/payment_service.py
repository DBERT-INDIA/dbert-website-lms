"""
services/payment_service.py - High-Level Payment Domain Service
Fulfills Phase 23 (Monolith Modularization) & Phase 2 QA Financial Remediation

Encapsulates:
1. Canonical server-side pricing determination for security deposits, fellowship/paid programs,
   courses, hiring deposits, and verification unlocks.
2. Authoritative `payment_intents` creation, binding, ownership/expiry/amount validation.
3. Order generation delegating to RazorpayClient.
4. Cryptographic HMAC signature verification & atomic payment event recording.
"""
import os
import time
import json
import uuid
from datetime import datetime, timedelta
from services.razorpay_client import (
    create_order as rzp_create_order,
    verify_payment_signature as rzp_verify_sig,
    verify_webhook_signature as rzp_verify_webhook,
    is_razorpay_enabled,
    get_public_config,
    RazorpayError,
)

# Canonical default caution deposit is ₹499 (never ₹1,000)
UPI_AMOUNT = int(os.environ.get("UPI_AMOUNT", "499"))
PAID_PROGRAM_AMOUNT = int(os.environ.get("PAID_PROGRAM_AMOUNT", "1999"))
BALANCE_PROGRAM_AMOUNT = 1500
VERIFICATION_AMOUNT = 299
ACCELERATE_AMOUNT = 4999
LAUNCHPAD_AMOUNT = 7999
PRICE_VERSION = "2026.11"


def _ts_str(dt: datetime | None = None) -> str:
    return (dt or datetime.now()).strftime("%Y-%m-%d %H:%M:%S")


class PaymentService:
    """Core payment domain service."""

    UPI_AMOUNT = UPI_AMOUNT
    PAID_PROGRAM_AMOUNT = PAID_PROGRAM_AMOUNT
    BALANCE_PROGRAM_AMOUNT = BALANCE_PROGRAM_AMOUNT
    VERIFICATION_AMOUNT = VERIFICATION_AMOUNT

    @staticmethod
    def is_enabled() -> bool:
        return is_razorpay_enabled()

    @staticmethod
    def get_client_config() -> dict:
        return get_public_config()

    @staticmethod
    def determine_pricing(conn, product_type: str, product_id=None, user_id=None, email=None) -> dict:
        """Determines server-side authoritative price and notes dict."""
        product_type = (product_type or "security_deposit").strip()
        ts = int(time.time())

        if product_type == "security_deposit":
            amount_inr = int(os.environ.get("UPI_AMOUNT", str(UPI_AMOUNT)))
            receipt = f"sd_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "security_deposit"}
        elif product_type in ("paid_program", "fellowship"):
            amount_inr = int(os.environ.get("PAID_PROGRAM_AMOUNT", str(PAID_PROGRAM_AMOUNT)))
            receipt = f"pp_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": product_type}
        elif product_type == "balance_1500":
            amount_inr = BALANCE_PROGRAM_AMOUNT
            receipt = f"bal_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "balance_1500"}
        elif product_type == "accelerate":
            amount_inr = ACCELERATE_AMOUNT
            receipt = f"acc_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "accelerate"}
        elif product_type == "launchpad":
            amount_inr = LAUNCHPAD_AMOUNT
            receipt = f"lp_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "launchpad"}
        elif product_type in ("verification_299", "certification_verification"):
            amount_inr = VERIFICATION_AMOUNT
            receipt = f"ver_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "verification_299"}
        elif product_type == "post_hire_deposit":
            if product_id is not None and conn is not None and user_id is not None:
                pa_row = conn.execute(
                    "SELECT id, intern_id FROM post_applications WHERE id=?",
                    (product_id,),
                ).fetchone()
                if pa_row and pa_row["intern_id"] != user_id:
                    raise PermissionError("Post application does not belong to authenticated intern")
            amount_inr = 499
            receipt = f"phd_{user_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "post_hire_deposit", "post_application_id": product_id}
        elif product_type == "course":
            course = conn.execute("SELECT id, price_inr, title FROM courses WHERE id=?", (product_id,)).fetchone()
            if not course or not course["price_inr"]:
                raise ValueError("Course not found or price not set")
            amount_inr = int(course["price_inr"])
            receipt = f"c_{user_id}_{product_id}_{ts}"
            notes = {"intern_id": user_id, "email": email, "product": "course", "course_id": product_id}
        else:
            raise ValueError(f"Invalid product type: {product_type}")

        return {
            "amount_inr": amount_inr,
            "expected_amount_paise": amount_inr * 100,
            "currency": "INR",
            "price_version": PRICE_VERSION,
            "receipt": receipt,
            "notes": notes,
            "product_type": product_type,
        }

    @staticmethod
    def create_payment_intent(
        conn,
        *,
        intern_id: int | None,
        application_id: int | None,
        email: str,
        product_type: str,
        expected_amount_inr: int,
        product_id=None,
        provider: str = "razorpay",
        provider_order_id: str | None = None,
        domain: str | None = None,
        joining_date: str | None = None,
        expires_minutes: int = 30,
        status: str = "created",
        intent_id: str | None = None,
    ) -> dict:
        """Persists a server-authoritative payment intent row."""
        now_dt = datetime.now()
        now_s = _ts_str(now_dt)
        exp_s = _ts_str(now_dt + timedelta(minutes=expires_minutes))
        iid = intent_id or f"pi_{uuid.uuid4().hex[:20]}"
        expected_paise = int(expected_amount_inr) * 100

        conn.execute(
            """
            INSERT INTO payment_intents (
                intent_id, intern_id, application_id, email, product_type, product_id,
                expected_amount_paise, currency, price_version, provider, provider_order_id,
                domain, joining_date, status, expires_at, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, 'INR', ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                iid,
                intern_id,
                application_id,
                (email or "").strip().lower(),
                product_type,
                str(product_id) if product_id is not None else None,
                expected_paise,
                PRICE_VERSION,
                provider,
                provider_order_id,
                domain,
                joining_date,
                status,
                exp_s,
                now_s,
                now_s,
            ),
        )
        return {
            "intent_id": iid,
            "intern_id": intern_id,
            "application_id": application_id,
            "email": (email or "").strip().lower(),
            "product_type": product_type,
            "product_id": product_id,
            "expected_amount_paise": expected_paise,
            "currency": "INR",
            "price_version": PRICE_VERSION,
            "provider": provider,
            "provider_order_id": provider_order_id,
            "domain": domain,
            "joining_date": joining_date,
            "status": status,
            "expires_at": exp_s,
        }

    @staticmethod
    def get_intent_by_order(conn, provider_order_id: str):
        if not provider_order_id:
            return None
        return conn.execute(
            "SELECT * FROM payment_intents WHERE provider_order_id = ? LIMIT 1",
            (provider_order_id,),
        ).fetchone()

    @staticmethod
    def get_intent_by_id(conn, intent_id: str):
        if not intent_id:
            return None
        return conn.execute(
            "SELECT * FROM payment_intents WHERE intent_id = ? LIMIT 1",
            (intent_id,),
        ).fetchone()

    @staticmethod
    def mark_intent_status(conn, intent_id: str, new_status: str) -> None:
        conn.execute(
            "UPDATE payment_intents SET status = ?, updated_at = ? WHERE intent_id = ?",
            (new_status, _ts_str(), intent_id),
        )

    @staticmethod
    def validate_intent_for_settlement(
        intent_row,
        *,
        expected_email: str | None = None,
        expected_intern_id: int | None = None,
        paid_amount_paise: int | None = None,
        check_expiry: bool = True,
    ) -> tuple[bool, int, str]:
        """Validates ownership, amount integrity, and expiry on a payment_intent.
        Returns (ok, http_status, error_message).
        """
        if not intent_row:
            return False, 404, "Payment order intent not found."

        intent_email = (intent_row["email"] or "").strip().lower()
        intent_intern_id = intent_row["intern_id"]
        if expected_email or expected_intern_id is not None:
            email_ok = bool(expected_email and intent_email == expected_email.strip().lower())
            id_ok = bool(expected_intern_id is not None and intent_intern_id == expected_intern_id)
            if not (email_ok or id_ok):
                return False, 403, "Forbidden: payment order belongs to another account."

        if intent_row["status"] == "refunded":
            return False, 409, "Payment has already been refunded."

        if check_expiry and intent_row["status"] != "paid" and intent_row["expires_at"]:
            try:
                exp_dt = datetime.strptime(str(intent_row["expires_at"])[:19], "%Y-%m-%d %H:%M:%S")
                if datetime.now() > exp_dt:
                    return False, 400, "Payment order intent has expired. Please initiate a new payment."
            except ValueError:
                pass

        if paid_amount_paise is not None:
            expected_paise = int(intent_row["expected_amount_paise"] or 0)
            if int(paid_amount_paise) < expected_paise:
                return (
                    False,
                    400,
                    f"Amount mismatch: expected {expected_paise} paise, got {int(paid_amount_paise)} paise.",
                )

        return True, 200, ""

    @staticmethod
    def create_payment_order(
        conn,
        product_type: str,
        product_id,
        user_id: int,
        email: str,
        application_id: int | None = None,
        domain: str | None = None,
        joining_date: str | None = None,
    ) -> dict:
        """Creates a payment_intent and binds it to a Razorpay order with authoritative pricing."""
        pricing = PaymentService.determine_pricing(conn, product_type, product_id, user_id, email)
        intent = PaymentService.create_payment_intent(
            conn,
            intern_id=user_id,
            application_id=application_id,
            email=email,
            product_type=pricing["product_type"],
            expected_amount_inr=pricing["amount_inr"],
            product_id=product_id,
            provider="razorpay",
            domain=domain,
            joining_date=joining_date,
            status="created",
        )
        notes = dict(pricing["notes"])
        notes["intent_id"] = intent["intent_id"]

        try:
            order = rzp_create_order(
                amount_inr=pricing["amount_inr"],
                receipt=pricing["receipt"],
                notes=notes,
            )
        except Exception:
            PaymentService.mark_intent_status(conn, intent["intent_id"], "failed")
            conn.commit()
            raise

        conn.execute(
            "UPDATE payment_intents SET provider_order_id = ?, status = 'pending', updated_at = ? WHERE intent_id = ?",
            (order["order_id"], _ts_str(), intent["intent_id"]),
        )
        conn.commit()

        return {
            "intent_id": intent["intent_id"],
            "order_id": order["order_id"],
            "amount": order["amount"],
            "currency": order["currency"],
            "key_id": order["key_id"],
            "product_type": pricing["product_type"],
        }

    @staticmethod
    def verify_payment_signature(order_id: str, payment_id: str, signature: str) -> bool:
        """Verifies signature via Razorpay HMAC."""
        return rzp_verify_sig(order_id, payment_id, signature)

    @staticmethod
    def verify_webhook_signature(body: bytes, signature: str) -> bool:
        """Verifies incoming webhook payload signature."""
        return rzp_verify_webhook(body, signature)

    @staticmethod
    def is_payment_processed(conn, payment_id: str) -> bool:
        """Checks if payment_id has already been successfully recorded."""
        if not payment_id:
            return False
        row = conn.execute(
            """
            SELECT id FROM payment_events
            WHERE (event_id=? OR event_id=? OR payload LIKE ?) AND status='processed'
            LIMIT 1
            """,
            (payment_id, f"pay_{payment_id}", f'%"payment_id": "{payment_id}"%'),
        ).fetchone()
        return bool(row)

    @staticmethod
    def try_acquire_event(conn, event_id: str, event_type: str, order_id: str, payment_id: str, payload: dict, status: str = "processed") -> bool:
        """Atomically inserts a payment_events row. Returns True if newly inserted, False if duplicate."""
        now = time.strftime("%Y-%m-%d %H:%M:%S")
        full_payload = dict(payload or {})
        if order_id:
            full_payload["order_id"] = order_id
        if payment_id:
            full_payload["payment_id"] = payment_id
        payload_str = json.dumps(full_payload)
        cur = conn.execute(
            """
            INSERT INTO payment_events (event_id, event_type, payload, processed_at, status)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(event_id) DO NOTHING
            """,
            (event_id, event_type, payload_str, now, status),
        )
        return cur.rowcount > 0

    @staticmethod
    def record_payment_event(conn, event_id: str, event_type: str, order_id: str, payment_id: str, payload: dict, status: str = "processed", commit: bool = True) -> int:
        """Atomically inserts or updates payment event record in a dialect-portable manner."""
        now = time.strftime("%Y-%m-%d %H:%M:%S")
        full_payload = dict(payload or {})
        if order_id:
            full_payload["order_id"] = order_id
        if payment_id:
            full_payload["payment_id"] = payment_id

        payload_str = json.dumps(full_payload)
        cur = conn.execute(
            """
            INSERT INTO payment_events (event_id, event_type, payload, processed_at, status)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(event_id) DO UPDATE SET
                event_type = excluded.event_type,
                payload = excluded.payload,
                status = excluded.status,
                processed_at = excluded.processed_at
            """,
            (event_id, event_type, payload_str, now, status),
        )
        if commit:
            conn.commit()
        row = conn.execute("SELECT id FROM payment_events WHERE event_id = ?", (event_id,)).fetchone()
        if row:
            try:
                return row["id"]
            except Exception:
                return row[0]
        return cur.lastrowid or 0
