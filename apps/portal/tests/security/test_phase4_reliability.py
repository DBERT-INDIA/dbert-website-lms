"""
Phase 4 Reliability, Outbox Lease Concurrency, Cron Auth & AI Failure Resilience Suite
Covers: P4-001..P4-011, SF-001..SF-015 (incl. SF-010 AI outage fail-closed)
"""
import os
import threading
from datetime import datetime, timedelta
from unittest.mock import patch

import pytest

from app import get_db
from services.ai.stipend_evaluator import StipendEvaluator
from services.outbox_service import (
    EVENT_APPLICATION_SELECTED,
    STATUS_DEAD_LETTER,
    STATUS_SENT,
    claim_outbox_batch,
    enqueue_outbox_event,
    mark_event_sent,
)


def test_outbox_concurrent_workers_never_double_claim(app_client):
    _, db_path = app_client
    os.environ["DB_FILE"] = db_path

    with get_db() as conn:
        for idx in range(6):
            enqueue_outbox_event(
                conn,
                EVENT_APPLICATION_SELECTED,
                "application",
                idx + 1,
                {"email": f"outbox{idx}@test.com", "name": f"User {idx}"},
            )
        conn.commit()

    claimed_a = []
    claimed_b = []
    barrier = threading.Barrier(2)

    def _worker(name, target_list):
        with get_db() as wconn:
            barrier.wait(timeout=5)
            batch = claim_outbox_batch(wconn, worker_id=name, limit=10)
            wconn.commit()
            target_list.extend([ev["id"] for ev in batch])

    ta = threading.Thread(target=_worker, args=("worker-A", claimed_a))
    tb = threading.Thread(target=_worker, args=("worker-B", claimed_b))
    ta.start()
    tb.start()
    ta.join(timeout=10)
    tb.join(timeout=10)

    overlap = set(claimed_a) & set(claimed_b)
    assert not overlap, f"Concurrent outbox workers double-claimed events: {overlap}"
    assert len(claimed_a) + len(claimed_b) == 6


def test_outbox_expired_lease_reclaimed_safely(app_client):
    _, db_path = app_client
    os.environ["DB_FILE"] = db_path

    with get_db() as conn:
        eid = enqueue_outbox_event(
            conn,
            EVENT_APPLICATION_SELECTED,
            "application",
            991,
            {"email": "lease@test.com", "name": "Lease Test"},
        )
        expired_ts = (datetime.now() - timedelta(minutes=15)).strftime("%Y-%m-%d %H:%M:%S")
        conn.execute(
            "UPDATE event_outbox SET status='PROCESSING', locked_by='crashed_worker', lock_expires_at=? WHERE id=?",
            (expired_ts, eid),
        )
        conn.commit()

        reclaimed = claim_outbox_batch(conn, worker_id="recovery_worker", limit=10)
        assert [ev["id"] for ev in reclaimed] == [eid]
        assert mark_event_sent(conn, eid) is True
        conn.commit()

        row = conn.execute("SELECT status, locked_by FROM event_outbox WHERE id=?", (eid,)).fetchone()
        assert row["status"] == STATUS_SENT
        assert row["locked_by"] is None


def test_ai_evaluator_provider_timeout_or_outage_fails_closed(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    monkeypatch.delenv("GEMINI_API_KEYS", raising=False)

    # 1. Missing key -> deferred manual review, never auto-approved
    no_key = StipendEvaluator.evaluate({"github_repo_url": "https://github.com/dbert/demo"}, "AI Agent Development", api_key="")
    assert no_key["score"] is None
    assert no_key["status"] == "AI_UNCONFIGURED_MANUAL_REVIEW"
    assert no_key["verdict"] == "AWAITING_MANUAL_REVIEW"

    # 2. Provider timeout / 500 -> AI_FAILED_MANUAL_REVIEW, score=None
    with patch("services.ai.gemini_provider.GeminiProvider.generate_content", side_effect=TimeoutError("Gemini timeout")):
        timed_out = StipendEvaluator.evaluate(
            {"github_repo_url": "https://github.com/dbert/demo"},
            "AI Agent Development",
            api_key="AIzaSyFakeTestKeyForTimeoutCheck12345",
        )
        assert timed_out["score"] is None
        assert timed_out["status"] == "AI_FAILED_MANUAL_REVIEW"
        assert timed_out["verdict"] == "PENDING_STAFF_REVIEW"


def test_cron_endpoints_reject_get_and_unauthorized(app_client, monkeypatch):
    client, _ = app_client
    import app as portal_app
    monkeypatch.setattr(portal_app, "CRON_SECRET", "phase4_cron_secret_val")

    from tests.conftest import csrf_headers
    hdrs = csrf_headers(client)

    # GET prohibited on state-changing cron endpoints
    assert client.get("/cron/cohort-reminders").status_code == 405
    assert client.get("/cron/expire-posts").status_code == 405
    assert client.get("/cron/process-outbox").status_code == 405

    # Missing or invalid X-Cron-Key rejected cleanly (403 without CSRF, 401 with wrong X-Cron-Key)
    for path in ("/cron/cohort-reminders", "/cron/expire-posts", "/cron/process-outbox"):
        assert client.post(path).status_code in (401, 403)
        assert client.post(path, headers=hdrs).status_code == 401
        assert client.post(path, headers={"X-Cron-Key": "wrong", **hdrs}).status_code == 401

    # Valid X-Cron-Key succeeds
    ok = client.post("/cron/process-outbox", headers={"X-Cron-Key": "phase4_cron_secret_val"})
    assert ok.status_code == 200
    assert ok.get_json()["status"] == "success"
