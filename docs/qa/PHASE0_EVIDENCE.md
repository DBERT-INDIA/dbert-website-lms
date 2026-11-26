# Phase 0 Gate Evidence — Baseline, Backup Restore & Topology

**Date:** 2026-11-27  
**Branch:** `qa/phase-0` (branched from `main` @ `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac`)  
**Remote:** `https://github.com/DBERT-INDIA/dbert-website-lms.git`

## 1. Completed Baseline Deliverables

- **P0-001 (Git & Source Integrity):** Recorded clean `main` SHA `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac`, created `qa/phase-0`, and preserved updated `DBERT_QA_REMEDIATION_MASTER_PLAN.md` in baseline branch.
- **P0-002 / P0-009 (Route Inventory):** Extracted **506** routes (**390** Flask portal endpoints + **116** Next.js App Router pages/API handlers) into [ROUTE_INVENTORY.csv](file:///c:/Users/user/Desktop/dbert-website-lms/docs/qa/ROUTE_INVENTORY.csv) and [ROUTE_INVENTORY.md](file:///c:/Users/user/Desktop/dbert-website-lms/docs/qa/ROUTE_INVENTORY.md).
- **P0-003 / P0-004 / QA-006 (EC2 Topology & Drift):** Verified active EC2 systemd ports (`3001`, `5001`), inactive API unit (`8000`), Nginx `dbert-unified.conf`, and remote repo commit drift (`11e6b450` + SCP-deployed deltas). Fixed stale port `5000`/`3000` & path references in `apps/portal/deploy/nginx.conf` and `apps/portal/deploy/deploy_ec2.sh`; documented canonical topology in [DEPLOYMENT_TOPOLOGY.md](file:///c:/Users/user/Desktop/dbert-website-lms/docs/qa/DEPLOYMENT_TOPOLOGY.md).
- **P0-005 / P0-006 (PostgreSQL Backup & Restore Rehearsal):**
  - Executed non-destructive backup: `/var/www/backups/dbert_lms_qa_baseline_20261127.dump` (`8,883,388` bytes via `sudo -u postgres pg_dump -Fc dbert_lms`).
  - Restored cleanly into isolated staging database `dbert_qa_staging` with **`RESTORE_ERRS=0`**.
  - Verified row counts & FK sanity on `dbert_qa_staging`:
    - `intern_accounts`: **3,152**
    - `applications`: **5,300**
    - `enrollments`: **471**
    - `intern_certificates`: **130**
    - `posts`: **259**
    - Orphaned `enrollments.application_id`: **0**
    - Pending/retry/dead-letter `event_outbox`: **0**
- **P0-007 / P0-008 / P0-010:** Inventoried non-secret `.env` keys, cron jobs, and data ownership boundaries (`apps/portal/uploads/`, `apps/portal/cert_output/`, `/var/www/backups/`, `data/`).
