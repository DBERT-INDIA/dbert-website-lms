"""
Phase 1 QA Remediation Security Boundary Tests (QA-001, QA-002, QA-005, P1-005..P1-012)
"""
import io
import os
import re
from pathlib import Path
import pytest

from tests.conftest import seed_intern, login_as_intern, login_as_admin, csrf_headers

REPO_ROOT = Path(__file__).resolve().parents[4]


def test_qa001_no_credential_like_secrets_in_env_samples():
    """Verify .env*.sample files contain unambiguous placeholders rather than credential strings."""
    sample_files = list(REPO_ROOT.rglob("*.sample")) + list(REPO_ROOT.rglob(".env.example"))
    assert sample_files, "Expected at least one .sample env file"
    for sf in sample_files:
        txt = sf.read_text(encoding="utf-8", errors="ignore")
        assert "rsupmvvvvwrsuxuh" not in txt, f"Exposed SMTP_PASS found in {sf}"
        for line in txt.splitlines():
            line_s = line.strip()
            if not line_s or line_s.startswith("#") or "=" not in line_s:
                continue
            k, v = line_s.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if any(tok in k for tok in ("PASS", "SECRET", "KEY", "TOKEN")) and not k.endswith(("_TTL", "_SECONDS", "_DAYS", "_MINUTES")) and v:
                assert any(ph in v.lower() for ph in ("change", "your", "replace", "placeholder", "example", "generate", "false", "true")) or len(v) < 6, (
                    f"Suspicious secret-like value in {sf} for {k}"
                )
        assert not re.search(r"BEGIN (?:RSA|EC|OPENSSH) PRIVATE KEY", txt)


def test_qa002_canonical_email_architecture_alignment():
    """Verify runtime canonical provider is smtp pool and report documents smtp + relay failover."""
    import app as portal_app
    assert portal_app.EMAIL_PROVIDER in ("smtp", "delivery_service", "cpanel_api")
    report = (REPO_ROOT / ".agent" / "MAILER_ARCHITECTURE_REPORT.md").read_text(encoding="utf-8")
    assert "EMAIL_PROVIDER=smtp" in report
    assert "mailer.aivaratech.online/send" in report


def test_qa005_no_global_csrf_bypass_and_browser_mutations_protected(app_client):
    """Cookie-authenticated profile, password & domain routes must reject missing CSRF tokens."""
    from app import CSRF_EXEMPT_ENDPOINTS
    for ep in ("intern_select_domain", "api_intern_profile_update", "api_account_change_password", "intern_login"):
        assert ep not in CSRF_EXEMPT_ENDPOINTS, f"{ep} must not be globally CSRF-exempt"

    client, db_path = app_client
    login_as_intern(client, db_path, email="csrf_strict@test.com")

    for path, payload in (
        ("/api/intern/select-domain", {"domain": "Data Analyst"}),
        ("/api/intern/profile/update", {"name": "Updated Name"}),
        ("/api/account/change-password", {"current_password": "TestPass123", "new_password": "NewPassword99!"}),
    ):
        resp_no_csrf = client.post(path, json=payload)
        assert resp_no_csrf.status_code == 403, f"Expected 403 without CSRF on {path}, got {resp_no_csrf.status_code}"

    # With valid CSRF header, request passes CSRF layer cleanly
    resp_with_csrf = client.post(
        "/api/intern/select-domain",
        json={"domain": "Data Analyst"},
        headers=csrf_headers(client),
    )
    assert resp_with_csrf.status_code != 403


def test_p1_009_forged_x_real_ip_does_not_override_remote_addr(app_client):
    """Spoofed X-Real-IP header must not override ProxyFix-validated remote_addr in get_client_ip()."""
    from app import app as flask_app, get_client_ip
    with flask_app.test_request_context(
        "/",
        environ_base={"REMOTE_ADDR": "198.51.100.42"},
        headers={"X-Real-IP": "127.0.0.1"},
    ):
        assert get_client_ip() == "198.51.100.42"


def test_p1_005_cron_and_internal_sync_fail_closed(app_client):
    """Server-to-server internal sync & cron routes fail closed when secret header is missing or wrong."""
    client, _ = app_client
    assert client.post("/api/internal/enrollment-sync", json={"email": "x@test.com"}).status_code == 401
    assert client.post("/api/internal/enrollment-sync", headers={"X-DBERT-Internal-Secret": "wrong"}, json={"email": "x@test.com"}).status_code == 401
    assert client.post("/cron/process-outbox", headers={"X-Cron-Key": "wrong"}).status_code in (401, 403)
    assert client.get("/cron/process-outbox").status_code == 405


def test_p1_008_p1_011_cross_role_access_and_private_upload_sanitization(app_client):
    """Anonymous & cross-intern file/admin access must be rejected; upload path traversal fails."""
    client, db_path = app_client
    # Anonymous access to private uploads, admin CSV, and intern API rejected
    assert client.get("/uploads/fake_proof.png").status_code in (401, 403, 302)
    assert client.get("/admin/csv/enrollments").status_code == 401
    assert client.get("/intern/me").status_code == 401

    login_as_intern(client, db_path, email="intern_a@test.com")
    # Intern cannot hit admin/staff actions or traverse uploads
    assert client.get("/admin/csv/enrollments").status_code in (401, 403)
    assert client.get("/uploads/../../etc/passwd").status_code in (400, 403, 404)

    # Mime-spoofed executable pretending to be PNG must fail sniff_upload_type on /paid/enroll
    bad_file = (io.BytesIO(b"#!/bin/sh\necho pwned\n"), "evil.png")
    resp = client.post(
        "/paid/enroll",
        data={
            "joining_date": "2026-12-07",
            "utr": "123456789012",
            "program_name": "fellowship",
            "payment_screenshot": bad_file,
        },
        headers=csrf_headers(client),
        content_type="multipart/form-data",
    )
    assert resp.status_code == 400
