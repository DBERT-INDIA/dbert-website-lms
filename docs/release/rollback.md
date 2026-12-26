# DBERT Website R3 EC2 Cutover — Rollback Plan

- **Release Branch & Deployed Commit SHA:** `release/website-r3-ec2` at `87a9fc8ec21c272200b874263fdfb6af8377d409`
- **Scope:** `apps/website` (`https://dbert.in`, port `3001`) **only**. `apps/portal` (`lms.dbert.in`), `dbert-api`, Nginx, PostgreSQL schema, `dhanvee.info`, and `gayatrieducation.tech` were untouched.
- **EC2 Backup Snapshot:** `/var/www/backups/pre-r3-20261225_180238/`
  - `website_live.tgz` (`1.5G` — prior `/var/www/dbert-website-lms/apps/website`)
  - `dbert_lms.dump` (`22M` — PG 16 custom-format snapshot, `962` TOC entries verified)
  - `website_env.sha256` (`e4e55feab5327e4e866dbe104a51242ac76ad74f8701f0cf8604105c40ee7845`)
- **Database Changes:** None (do NOT run `prisma migrate deploy` or `prisma db push` on live EC2 `dbert_lms`).
- **Deployment Status:** **Live & verified** on `https://dbert.in` (2026-12-26).

## How to Rollback (`apps/website` Only)
1. **1-Minute EC2 Snapshot Rollback:**
   ```bash
   sudo systemctl stop dbert-website.service
   tar -xzf /var/www/backups/pre-r3-20261225_180238/website_live.tgz -C /var/www/dbert-website-lms/apps/
   rm -rf /var/www/dbert-website-lms/apps/website/.next/standalone/data
   ln -s /var/www/dbert-website-lms/data /var/www/dbert-website-lms/apps/website/.next/standalone/data
   sudo systemctl start dbert-website.service
   curl -sS -o /dev/null -w "HTTP=%{http_code}\n" https://dbert.in/
   ```
2. **Verify Untouched Neighbors & `.env`:**
   - Check `sha256sum /var/www/dbert-website-lms/apps/website/.env` matches `website_env.sha256`.
   - Confirm `https://lms.dbert.in/health`, `https://dhanvee.info/`, and `https://gayatrieducation.tech/` return `200`.

## Legacy Reference
- Prior Fellowship remediation baseline: `4bfa105a84ae468c1afbf7e72cf0f32f0208fcd1` on `main` (`fix/fellowship-landing-pages`).
