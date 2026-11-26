# QA Remediation Changelog

- **2026-11-27 (`qa/phase-0`):** Completed Phase 0 baseline discovery (`HEAD` `3f29bf6` -> EC2 `11e6b450` + SCP deltas), extracted 506-route inventory (`docs/qa/ROUTE_INVENTORY.csv`, `.md`), verified non-destructive `pg_dump` backup (`8,883,388` bytes) + clean isolated restore into `dbert_qa_staging` (`RESTORE_ERRS=0`, `0` orphan enrollments), fixed legacy port/path drift in `apps/portal/deploy/nginx.conf` & `deploy_ec2.sh` (`QA-006`), and initialized `.agent/QA_REMEDIATION_*` governance ledger.
