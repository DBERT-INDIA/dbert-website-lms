"""
Phase 7 Health vs Readiness, Schema Sync, Telemetry & Concurrent Load Smoke Suite
Covers: QA-011, P7-001..P7-012
"""
import os
import threading
import time
from pathlib import Path
from unittest.mock import patch

import app as portal_app
from app import AUTH_COOKIE, app, create_session


def test_health_liveness_independent_of_readiness_db_failure(app_client):
    client, db_path = app_client
    os.environ["DB_FILE"] = db_path

    # Healthy baseline: both /health and /ready return 200
    live = client.get("/health")
    assert live.status_code == 200
    assert live.get_json()["status"] == "ok"

    ready = client.get("/ready")
    assert ready.status_code == 200
    ready_json = ready.get_json()
    assert ready_json["checks"]["database_connected"] is True
    assert ready_json["checks"]["tables_accessible"] is True
    assert ready_json["checks"]["outbox_healthy"] is True

    # Simulate DB failure: /health MUST stay 200 (liveness), /ready MUST return 503
    with patch.object(portal_app, "get_db", side_effect=ConnectionError("PG pool exhausted")):
        assert client.get("/health").status_code == 200
        down_ready = client.get("/ready")
        assert down_ready.status_code == 503
        assert down_ready.get_json()["status"] == "not_ready"


def test_telemetry_admin_rbac_and_postgres_schema_sync(app_client):
    client, _ = app_client
    assert client.get("/admin/telemetry").status_code == 401

    a_tok = create_session("qa.admin@dbert.in", "admin")
    client.set_cookie(AUTH_COOKIE, a_tok)
    ok = client.get("/admin/telemetry")
    assert ok.status_code == 200
    assert ok.get_json()["status"] == "success"

    # Verify Postgres schema SQL and migration SQL contain Phase 2-3 additions
    root = Path(__file__).resolve().parents[4]
    root_schema = (root / "docs" / "POSTGRES_SCHEMA.sql").read_text(encoding="utf-8")
    mig_sql = (root / "apps" / "portal" / "migrations" / "qa_phase2_3_postgres.sql").read_text(encoding="utf-8")
    for token in ("payment_intents", "admin_audit_log", "idx_enrollments_rzp_pay", "idx_enrollments_utr_unique"):
        assert token in root_schema
        assert token in mig_sql
    assert "intern_articles_backup_20261114 OWNER TO dbert_user" in mig_sql


def test_concurrent_read_catalogue_load_smoke(app_client):
    _, db_path = app_client
    os.environ["DB_FILE"] = db_path
    statuses = []
    latencies = []
    lock = threading.Lock()
    barrier = threading.Barrier(8)

    def _hit():
        with app.test_client() as c:
            barrier.wait(timeout=5)
            for path in ("/health", "/program", "/jobs", "/api/payment/config"):
                t0 = time.perf_counter()
                r = c.get(path)
                dt = (time.perf_counter() - t0) * 1000
                with lock:
                    statuses.append(r.status_code)
                    latencies.append(dt)

    threads = [threading.Thread(target=_hit) for _ in range(8)]
    for t in threads:
        t.start()
    for t in threads:
        t.join(timeout=15)

    assert len(statuses) == 32
    assert all(s == 200 for s in statuses), f"Non-200 under concurrent read load: {statuses}"
    p95 = sorted(latencies)[int(0.95 * len(latencies)) - 1]
    assert p95 < 2000, f"Read p95 latency unexpectedly high: {p95:.1f}ms"
