"""
Phase 5 Website->LMS Funnel, Two-Track Copy Parity, Receipt & Redirect Safety Suite
Covers: QA-008, QA-009, P5-001..P5-016, UX-001..UX-010
"""
import os
from datetime import datetime
from unittest.mock import patch

import app as portal_app
from app import _safe_portal_next, get_db, send_enrollment_acceptance_dossier_email
from tests.conftest import csrf_headers, login_as_intern, seed_intern


def test_safe_portal_next_blocks_open_redirects():
    assert _safe_portal_next("/portal/offer") == "/portal/offer"
    assert _safe_portal_next("/program?track=fellowship") == "/program?track=fellowship"
    for bad in (
        "https://evil.com/phish",
        "http://evil.com",
        "//evil.com",
        "/\\evil.com",
        "/\tevil.com",
        "/@evil.com",
        "javascript:alert(1)",
        "",
        None,
    ):
        assert _safe_portal_next(bad) is None, f"Failed to block unsafe next target: {bad!r}"


def test_qa008_no_free_track_ambiguity_in_public_and_offer_surfaces(app_client):
    client, db_path = app_client
    os.environ["DB_FILE"] = db_path

    # 1. /llms.txt explicitly states NO free/₹0 track and both canonical tracks
    llms = client.get("/llms.txt")
    assert llms.status_code == 200
    llms_txt = llms.get_data(as_text=True)
    assert "does NOT offer a free" in llms_txt
    assert "499" in llms_txt and "1,999" in llms_txt

    # 2. Landing page (/) & /terms do not promise a free track
    home = client.get("/").get_data(as_text=True)
    assert "DBERT does not offer a free internship track" in home
    assert "499 Security Deposit" in home and "1,999" in home

    terms = client.get("/terms").get_data(as_text=True)
    assert "does <strong>not</strong> offer a free" in terms

    # 3. Offer letter portal no longer prints "Fellowship Program Fee ... ₹0"
    email = "p5_offer@test.com"
    seed_intern(db_path, email, "TestPass123!", "Phase5 Intern")
    with get_db() as conn:
        now_s = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        conn.execute("UPDATE intern_accounts SET signup_stage=3 WHERE email=?", (email,))
        conn.execute(
            """
            INSERT INTO applications (
                name, email, phone, city, college, course, semester,
                year_of_passing, domain, why_join, status, created_at, updated_at
            ) VALUES ('Phase5 Intern', ?, '9876500111', 'Delhi', 'IIT', 'BTech', '6', '2026',
                      'AI Agent Development', 'Build systems', 'Selected', ?, ?)
            ON CONFLICT(email, domain) DO UPDATE SET status='Selected'
            """,
            (email, now_s, now_s),
        )
        conn.commit()
    login_as_intern(client, db_path, email, "TestPass123!")
    offer_html = client.get("/portal/offer").get_data(as_text=True)
    assert "Fellowship Program Fee" not in offer_html
    assert "₹0 (Fully Sponsored)" not in offer_html


def test_transactional_payment_voucher_email_and_canonical_domain(app_client):
    _, db_path = app_client
    os.environ["DB_FILE"] = db_path
    captured = {}

    def _fake_send(to_email, subject, html_body, name="", campaign="", **kwargs):
        captured["to"] = to_email
        captured["subject"] = subject
        captured["html"] = html_body

    with patch.object(portal_app, "send_email_async", side_effect=_fake_send):
        enr_rec = {
            "id": 77,
            "name": "Asha Verma",
            "email": "asha.p5@test.com",
            "domain": "AI Agent Development",
            "college": "NIT Trichy",
            "joining_date": "2026-12-07",
            "product": "free_deposit",
            "amount": 499,
            "utr": "123456789012",
        }
        assert send_enrollment_acceptance_dossier_email(enr_rec) is True

    assert "123456789012" in captured["html"]
    assert "https://lms.dbert.in" in captured["html"]
    assert "dbert.online" not in captured["html"].lower()


def test_ux_empty_search_and_certificate_404_states(app_client):
    client, _ = app_client
    # Public non-existent certificate renders clean 404 verification state
    missing_cert = client.get("/portal/certificate/CERT-NONEXISTENT-99999")
    assert missing_cert.status_code == 404
    assert b"Could not verify" in missing_cert.data

    # Empty jobs search returns 200 without crashing
    jobs_empty = client.get("/jobs?q=zzz_nonexistent_role_12345")
    assert jobs_empty.status_code == 200
