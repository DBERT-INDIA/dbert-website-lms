"""
routes/intern.py - Intern Portal, Certificates & Privacy Control Blueprint
Fulfills Phase 23 (Monolith Modularization) & QA Phase 3 Identity / Privacy Controls

Endpoints:
- GET  /intern/certificates
- GET  /api/account/export
- POST /api/account/delete
"""
from flask import Blueprint, jsonify, make_response, request, session
from services.auth_service import AuthService
from services.certificate_service import CertificateService
from services.privacy_service import filter_fields
from app import (
    get_db, current_intern, log_error, now_str,
    clean_text, _clear_session_cookie, record_admin_audit,
)

intern_bp = Blueprint("intern", __name__)


@intern_bp.route("/intern/certificates", methods=["GET"])
def intern_certificates_json():
    """Returns earned certificates for the logged-in intern."""
    try:
        with get_db() as conn:
            intern = AuthService.current_intern(conn)
        if not intern:
            return jsonify({"status": "error", "message": "Unauthorized"}), 401

        with get_db() as conn:
            email = (intern.get("email") or "").strip().lower()
            certs = CertificateService.get_intern_certificates(conn, intern["id"], email)
            for d in certs:
                d["download_url"] = d.get("url") or f"/portal/certificate/{d['cert_id']}"
        return jsonify({"status": "success", "certificates": certs})
    except Exception as e:
        log_error("intern-certificates", e)
        return jsonify({"status": "error", "message": "Error"}), 500


@intern_bp.route("/api/account/export", methods=["GET"])
def api_account_export():
    """Exports the authenticated intern's personal data with SENSITIVE/ADMIN_ONLY fields stripped."""
    try:
        with get_db() as conn:
            intern = AuthService.current_intern(conn)
            if not intern:
                return jsonify({"status": "error", "message": "Unauthorized"}), 401
            email = (intern.get("email") or "").strip().lower()

            apps = [
                filter_fields("applications", dict(r), viewer_role="intern", is_owner=True)
                for r in conn.execute(
                    "SELECT * FROM applications WHERE LOWER(email)=LOWER(?) ORDER BY id DESC",
                    (email,),
                ).fetchall()
            ]
            enrollments = [
                filter_fields("enrollments", dict(r), viewer_role="intern", is_owner=True)
                for r in conn.execute(
                    "SELECT * FROM enrollments WHERE LOWER(email)=LOWER(?) ORDER BY id DESC",
                    (email,),
                ).fetchall()
            ]
            submissions = [
                filter_fields("task_submissions", dict(r), viewer_role="intern", is_owner=True)
                for r in conn.execute(
                    "SELECT * FROM task_submissions WHERE intern_id=? ORDER BY id DESC",
                    (intern["id"],),
                ).fetchall()
            ]
            certs = CertificateService.get_intern_certificates(conn, intern["id"], email)

        account_safe = filter_fields("intern_accounts", dict(intern), viewer_role="intern", is_owner=True)
        resp = make_response(jsonify({
            "status": "success",
            "exported_at": now_str(),
            "account": account_safe,
            "applications": apps,
            "enrollments": enrollments,
            "submissions": submissions,
            "certificates": certs,
        }))
        resp.headers["Cache-Control"] = "private, no-store, max-age=0"
        return resp
    except Exception as e:
        log_error("api-account-export", e)
        return jsonify({"status": "error", "message": "Failed to export account data."}), 500


@intern_bp.route("/api/account/delete", methods=["POST"])
def api_account_delete():
    """Deactivates authenticated intern account, revokes all active sessions, and logs audit entry."""
    try:
        with get_db() as conn:
            intern = AuthService.current_intern(conn)
            if not intern:
                return jsonify({"status": "error", "message": "Unauthorized"}), 401

            data = request.get_json(silent=True) or {}
            confirm_pwd = clean_text(data.get("password"))
            if int(intern.get("password_set") or 0) == 1 and intern.get("password_hash"):
                if not confirm_pwd:
                    return jsonify({"status": "error", "message": "Current password confirmation is required."}), 400
                if not AuthService.verify_password(intern["password_hash"], confirm_pwd):
                    return jsonify({"status": "error", "message": "Invalid password."}), 403

            email = (intern.get("email") or "").strip().lower()
            now = now_str()
            req_id = request.headers.get("X-Request-ID", "")

            conn.execute(
                "UPDATE intern_accounts SET is_active=0, password_hash=NULL, password_set=0, updated_at=? WHERE id=?",
                (now, intern["id"]),
            )
            conn.execute("DELETE FROM user_sessions WHERE LOWER(email)=LOWER(?)", (email,))
            record_admin_audit(
                conn,
                actor=email,
                actor_role="intern",
                action="account_self_deactivate",
                target_type="intern_account",
                target_id=intern["id"],
                old_value="active",
                new_value="deactivated",
                reason="Self-service account deletion/deactivation",
                request_id=req_id,
            )
            conn.commit()

        session.clear()
        resp = make_response(jsonify({
            "status": "success",
            "message": "Your account has been deactivated and all active sessions have been revoked.",
            "redirect": "/",
        }))
        _clear_session_cookie(resp)
        return resp
    except Exception as e:
        log_error("api-account-delete", e)
        return jsonify({"status": "error", "message": "Account deactivation failed."}), 500
