# DBERT Website + LMS — Canonical Production Deployment Topology (`P0-003`, `QA-006`)

**Recorded Baseline:** 2026-12-26 (Updated post R3 website-only cutover)
**Repository Remote:** `https://github.com/DBERT-INDIA/dbert-website-lms.git` (`release/website-r3-ec2` deployed to `apps/website` only; `main` @ `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac`)
**Production Host:** `ubuntu@3.26.237.171`
**Remote Base Directory:** `/var/www/dbert-website-lms` (`apps/website` deployed via clean `git archive` + standalone build + `dbert-website.service` restart; rollback snapshot `/var/www/backups/pre-r3-20261225_180238/`)

## 1. Canonical Services & Ports

| Service / Unit | Runtime | Bind Address & Port | Working Directory | Nginx Host(s) | Status at 2026-12-26 |
|---|---|---|---|---|---|
| `dbert-website.service` | Node `.next/standalone/server.js` (Next.js 16.3.4) | `127.0.0.1:3001` | `/var/www/dbert-website-lms/apps/website` | `dbert.in`, `www.dbert.in` (301) | `active` |
| `dbert-portal.service` | Gunicorn (`2` workers, `4` threads, `wsgi:app`) | `127.0.0.1:5001` | `/var/www/dbert-website-lms/apps/portal` | `lms.dbert.in` | `active` (untouched by R3 cutover) |
| `dbert-api.service` | Uvicorn (`backend.main:app`) | `127.0.0.1:8000` | `/var/www/dbert-website-lms/dbert-api-package` | `api.dbert.in` (DNS currently NXDOMAIN) | `active` (untouched) |
| `nginx.service` | Reverse Proxy + Certbot SSL | `:80`, `:443` | `/etc/nginx/sites-enabled/dbert-unified.conf` | All canonical hosts above | `active` |
| `postgresql.service` | PostgreSQL 16 (`dbert_lms`, schema `dbert_internship`) | `127.0.0.1:5432` | System data dir | Local socket / loopback only | `active` |
| `site-dhanvee-info.service` | Next.js (unrelated co-hosted site) | `127.0.0.1:3002` | `/var/www/dhanvee-info` | `dhanvee.info` | `active` (untouched) |
| `gayatri.service` | Gunicorn (unrelated co-hosted site) | `127.0.0.1:5002` | `/var/www/gayatri` | `gayatrieducation.tech` | `active` (untouched) |

*(Note: Public DNS currently resolves `dbert.in`, `www.dbert.in`, `lms.dbert.in`, `dhanvee.info`, `gayatrieducation.tech` → `3.26.237.171`; `api.dbert.in` and `dbert.online` return `NXDOMAIN`.)*

## 2. Canonical Deployment Files vs Deprecated Configs (`QA-006`)

- **Canonical configs:** `deploy/dbert-website.service`, `deploy/dbert-portal.service`, `deploy/dbert-api.service`, `deploy/dbert-unified-nginx.conf`, `deploy/deploy_ec2_unified.sh`, `deploy/backup_to_s3.sh`.
- **Legacy configs fixed/deprecated (`QA-006`):** `apps/portal/deploy/nginx.conf`, `apps/portal/deploy/deploy_ec2.sh`, and `apps/portal/deploy/internship.service` were updated to canonical ports (`3001`, `5001`) & path (`/var/www/dbert-website-lms/apps/portal`) and marked deprecated in favor of root `/deploy/`.

## 3. Environment Variable Names Inventory (`P0-007`, Values Redacted)

`apps/portal/.env` uses `EMAIL_PROVIDER=cpanel_api` / `SMTP_HOST=mail.dbert.in:465` (Gmail SMTP retired). `apps/website/.env` does not currently define `RAZORPAY_KEY_ID`/`RAZORPAY_KEY_SECRET` (checkout falls back cleanly to UPI QR + 12-digit UTR at `/enroll/1999`) or `GEMINI_API_KEY` (deterministic CV parser fallback). `INTERNAL_SYNC_SECRET` coordination between `apps/website` and `apps/portal` is tracked for future portal maintenance.

## 4. Cron Jobs, Symlinks & Backups (`P0-006`, `P0-008`)

- `0 2 * * * /var/www/dbert-website-lms/deploy/backup_to_s3.sh >> /var/www/dbert-website-lms/logs/dbert_backup.log 2>&1` (`chmod +x` applied 2026-12-25)
- `*/15 * * * * /var/www/dbert-website-lms/deploy/run_cron_tasks.sh >> /var/www/dbert-website-lms/logs/dbert_cron.log 2>&1`
- Mandatory standalone symlink recreated after every `apps/website` build: `/var/www/dbert-website-lms/apps/website/.next/standalone/data -> /var/www/dbert-website-lms/data`
- Pre-R3 verified snapshot: `/var/www/backups/pre-r3-20261225_180238/{dbert_lms.dump,website_live.tgz,website_env.sha256}`
- Do **not** run `prisma migrate deploy` or `prisma db push` on live `dbert_lms` (`public._prisma_migrations` absent; schema already live).
