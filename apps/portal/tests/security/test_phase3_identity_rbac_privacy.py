"""
Phase 3 Identity, State Machine, RBAC, Privacy & Deactivation Revocation Suite
Covers: P3-001..P3-009, SEC-001..SEC-010
"""
import os
from datetime import datetime

import pytest

from app import create_session, get_db, AUTH_COOKIE
from services.auth_service import AuthService
from tests.conftest import csrf_headers, login_as_intern, seed_intern


@pytest.fixture
def phase3_setup(app_client):
    client, db_path = app_client
    os.environ["DB_FILE"] = db_path
    now_s = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    i1 = seed_intern(db_path, "p3a@test.com", "TestPass123!", "Phase Three A")
    i2 = seed_intern(db_path, "p3b@test.com", "TestPass123!", "Phase Three B")
    with get_db() as conn:
        # Both accounts share the same phone contact intentionally
        conn.execute("UPDATE intern_accounts SET phone='9876500001' WHERE id IN (?, ?)", (i1, i2))
        conn.execute(
            """
            INSERT OR IGNORE INTO mentors (name, email, domain, password_hash, is_active, created_at, updated_at)
            VALUES ('Mentor P3', 'mentor.p3@dbert.in', 'AI Agent Development', ?, 1, ?, ?)
            """,
            (AuthService.set_password_hash("MentorPass123!"), now_s, now_s),
        )
        conn.execute(
            """
            INSERT INTO applications (
                name, email, phone, city, college, course, semester,
                year_of_passing, domain, why_join, status, mentor_email, mentor_note, created_at, updated_at
            ) VALUES ('Phase Three A', 'p3a@test.com', '9876500001', 'Delhi', 'IIT', 'BTech', '6', '2026',
                      'AI Agent Development', 'Reason', 'Under Review', 'mentor.p3@dbert.in', 'INTERNAL_SECRET_NOTE', ?, ?)
            ON CONFLICT(email, domain) DO UPDATE SET
                status='Under Review', mentor_email='mentor.p3@dbert.in', mentor_note='INTERNAL_SECRET_NOTE'
            """,
            (now_s, now_s),
        )
        conn.commit()
    return client, db_path, i1, i2


def test_shared_phone_ambiguous_rejected_without_account_leak(phase3_setup):
    client, db_path, _, _ = phase3_setup

    # 1. /check-email by shared phone returns 409 without leaking either email
    chk = client.post("/check-email", json={"email": "9876500001"}, headers=csrf_headers(client))
    assert chk.status_code == 409
    body = chk.get_json()
    assert body["code"] == "ambiguous_phone"
    assert "p3a@test.com" not in str(body)
    assert "p3b@test.com" not in str(body)

    # 2. /intern/login by shared phone also refuses ambiguous login
    res = client.post(
        "/intern/login",
        json={"email": "9876500001", "password": "TestPass123!"},
        headers=csrf_headers(client),
    )
    assert res.status_code == 409
    assert res.get_json()["code"] == "ambiguous_phone"

    # 3. Email login works deterministically
    ok = client.post(
        "/intern/login",
        json={"email": "p3a@test.com", "password": "TestPass123!"},
        headers=csrf_headers(client),
    )
    assert ok.status_code == 200


def test_mentor_and_admin_state_transitions_enforced_with_audit_logs(phase3_setup):
    client, db_path, _, _ = phase3_setup
    with get_db() as conn:
        app_row = conn.execute("SELECT id FROM applications WHERE email='p3a@test.com'").fetchone()
        app_id = app_row["id"]

    # Authenticate as mentor
    m_tok = create_session("mentor.p3@dbert.in", "mentor")
    client.set_cookie(AUTH_COOKIE, m_tok)
    hdrs = csrf_headers(client)

    # Illegal mentor target ('Accepted') -> 403 UnauthorizedTransitionError
    r_forbidden = client.post(
        "/mentor/update-status",
        json={"id": app_id, "status": "Accepted", "note": "Should not be allowed"},
        headers=hdrs,
    )
    assert r_forbidden.status_code == 403

    # Legal mentor transition ('Under Review' -> 'Selected') -> 200 + dual audit logs
    r_ok = client.post(
        "/mentor/update-status",
        json={"id": app_id, "status": "Selected", "note": "Strong interview"},
        headers=hdrs,
    )
    assert r_ok.status_code == 200

    # Admin updates status cleanly via /admin/application/update with optimistic expected_status
    a_tok = create_session("qa.admin@dbert.in", "admin")
    client.set_cookie(AUTH_COOKIE, a_tok)
    ahdrs = csrf_headers(client)

    stale = client.post(
        "/admin/application/update",
        json={"application_id": app_id, "status": "Rejected", "expected_status": "Under Review"},
        headers=ahdrs,
    )
    assert stale.status_code == 409

    illegal = client.post(
        "/admin/application/update",
        json={"application_id": app_id, "status": "Apply Pending"},
        headers=ahdrs,
    )
    assert illegal.status_code == 400

    valid_admin = client.post(
        "/admin/application/update",
        json={"application_id": app_id, "status": "Accepted", "expected_status": "Selected", "note": "Manual accept"},
        headers=ahdrs,
    )
    assert valid_admin.status_code == 200

    with get_db() as conn:
        hist = conn.execute(
            "SELECT old_status, new_status, changed_by FROM application_status_history WHERE application_id=? ORDER BY id ASC",
            (app_id,),
        ).fetchall()
        assert [(h["old_status"], h["new_status"], h["changed_by"]) for h in hist] == [
            ("Under Review", "Selected", "mentor.p3@dbert.in"),
            ("Selected", "Accepted", "qa.admin@dbert.in"),
        ]
        audits = conn.execute(
            "SELECT actor, actor_role, action, old_value, new_value FROM admin_audit_log WHERE target_id=? ORDER BY id ASC",
            (str(app_id),),
        ).fetchall()
        assert len(audits) == 2
        assert audits[0]["actor"] == "mentor.p3@dbert.in"
        assert audits[1]["actor"] == "qa.admin@dbert.in"


def test_intern_cannot_escalate_privileges_or_access_admin_endpoints(phase3_setup):
    client, db_path, i1, _ = phase3_setup
    login_as_intern(client, db_path, "p3a@test.com", "TestPass123!")
    hdrs = csrf_headers(client)

    with get_db() as conn:
        app_id = conn.execute("SELECT id FROM applications WHERE email='p3a@test.com'").fetchone()["id"]

    # Intern cannot call admin/mentor status endpoints
    assert client.post("/admin/application/update", json={"application_id": app_id, "status": "Accepted"}, headers=hdrs).status_code == 401
    assert client.post("/mentor/update-status", json={"id": app_id, "status": "Selected"}, headers=hdrs).status_code == 401

    # Intern profile update ignores privilege fields
    client.post(
        "/intern/update-profile",
        json={"name": "Safe Name", "signup_stage": 5, "stipend_verified": 1, "is_active": 1},
        headers=hdrs,
    )
    with get_db() as conn:
        acct = conn.execute("SELECT signup_stage, stipend_verified FROM intern_accounts WHERE id=?", (i1,)).fetchone()
        assert int(acct["signup_stage"] or 0) < 5
        assert int(acct["stipend_verified"] or 0) == 0


def test_account_export_filters_sensitive_fields_and_deactivation_revokes_files(phase3_setup, tmp_path):
    client, db_path, i1, _ = phase3_setup
    import app as portal_app

    # Stage a real private file owned by i1 in UPLOAD_FOLDER
    orig_upload = portal_app.app.config["UPLOAD_FOLDER"]
    portal_app.app.config["UPLOAD_FOLDER"] = str(tmp_path)
    priv_name = "p3_receipt.png"
    with open(os.path.join(str(tmp_path), priv_name), "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\nfakeimg")

    try:
        with get_db() as conn:
            conn.execute(
                "INSERT INTO enrollments (intern_id, email, payment_screenshot, payment_status) VALUES (?, 'p3a@test.com', ?, 'Accepted')",
                (i1, priv_name),
            )
            conn.commit()

        login_as_intern(client, db_path, "p3a@test.com", "TestPass123!")
        hdrs = csrf_headers(client)

        # 1. Export omits password_hash and ADMIN_ONLY mentor_note
        exp = client.get("/api/account/export")
        assert exp.status_code == 200
        exp_json = exp.get_json()
        assert "password_hash" not in exp_json["account"]
        assert exp_json["applications"]
        assert "mentor_note" not in exp_json["applications"][0]
        assert "INTERNAL_SECRET_NOTE" not in str(exp_json)

        # 2. Create a second independent token (simulate second device) & verify file access works while active
        second_tok = create_session("p3a@test.com", "intern")
        assert client.get(f"/uploads/{priv_name}").status_code == 200

        # 3. Wrong password on /api/account/delete rejected (403)
        bad_del = client.post("/api/account/delete", json={"password": "WrongPassword"}, headers=hdrs)
        assert bad_del.status_code == 403

        # 4. Correct password deactivates account & revokes ALL sessions (including second_tok!)
        ok_del = client.post("/api/account/delete", json={"password": "TestPass123!"}, headers=hdrs)
        assert ok_del.status_code == 200

        # Replay second_tok against protected routes and direct private upload -> MUST be 401
        client.set_cookie(AUTH_COOKIE, second_tok)
        assert client.get("/intern/me").status_code == 401
        assert client.get("/api/account/export").status_code == 401
        assert client.get(f"/uploads/{priv_name}").status_code == 401
    finally:
        portal_app.app.config["UPLOAD_FOLDER"] = orig_upload
