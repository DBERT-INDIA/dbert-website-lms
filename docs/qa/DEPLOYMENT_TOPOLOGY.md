# DBERT Website + LMS — Canonical Production Deployment Topology (`P0-003`, `QA-006`)

**Recorded Baseline:** 2026-11-27  
**Repository Remote:** `https://github.com/DBERT-INDIA/dbert-website-lms.git` (`main` @ `3f29bf614c0b6528eaec97fd3fd1a3bc34993fac`)  
**Production Host:** `ubuntu@3.26.237.171`  
**Remote Base Directory:** `/var/www/dbert-website-lms` (deployed via SCP + standalone build + systemd restart; remote `.git` HEAD was `11e6b450` with working-tree syncs)

## 1. Canonical Services & Ports

| Service / Unit | Runtime | Bind Address & Port | Working Directory | Nginx Host(s) | Status at Baseline |
|---|---|---|---|---|---|
| `dbert-website.service` | Node `.next/standalone/server.js` (Next.js 16) | `127.0.0.1:3001` | `/var/www/dbert-website-lms/apps/website` | `dbert.in`, `www.dbert.in` (301), `dbert.online` (301 -> `dbert.in`) | `active` |
| `dbert-portal.service` | Gunicorn (`4` workers, `wsgi:app`) | `127.0.0.1:5001` | `/var/www/dbert-website-lms/apps/portal` | `lms.dbert.in`, `internship.dbert.online` (301 -> `lms.dbert.in`), `api.dbert.in` (auth/app proxy) | `active` |
| `dbert-api.service` | Uvicorn (`backend.main:app`, `4` workers) | `127.0.0.1:8000` | `/var/www/dbert-website-lms/dbert-api-package` | `api.dbert.in` (`/api/v1`, `/graphql`) | `inactive` |
| `nginx.service` | Reverse Proxy + Certbot SSL | `:80`, `:443` | `/etc/nginx/sites-enabled/dbert-unified.conf` | All canonical hosts above | `active` |
| `postgresql.service` | PostgreSQL (`dbert_lms`, schema `dbert_internship`) | `127.0.0.1:5432` | System data dir | Local socket / loopback only | `active` |

*(Co-hosted unrelated service on `127.0.0.1:5002`: `gayatrieducation.tech` via `/etc/nginx/sites-enabled/gayatri.conf`.)*

## 2. Canonical Deployment Files vs Deprecated Configs (`QA-006`)

- **Canonical configs:** `deploy/dbert-website.service`, `deploy/dbert-portal.service`, `deploy/dbert-api.service`, `deploy/dbert-unified-nginx.conf`, `deploy/deploy_ec2_unified.sh`, `deploy/backup_to_s3.sh`.
- **Legacy configs fixed/deprecated (`QA-006`):** `apps/portal/deploy/nginx.conf`, `apps/portal/deploy/deploy_ec2.sh`, and `apps/portal/deploy/internship.service` were updated to canonical ports (`3001`, `5001`) & path (`/var/www/dbert-website-lms/apps/portal`) and marked deprecated in favor of root `/deploy/`.

## 3. Environment Variable Names Inventory (`P0-007`, Values Redacted)

`apps/portal/.env` defines: `FLASK_ENV`, `FLASK_DEBUG`, `REQUIRE_POSTGRES`, `DATABASE_URL`, `POSTGRES_SCHEMA`, `SITE_ORIGIN`, `SESSION_COOKIE_DOMAIN`, `FLASK_SECRET_KEY`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_KEY`, `UPLOAD_FOLDER`, `EMAIL_PROVIDER` (`smtp`), `SMTP_HOST` (`smtp.gmail.com`), `SMTP_PORT` (`465`), `SMTP_USER`, `FROM_EMAIL`, `FROM_NAME`, `PAID_PROGRAM_AMOUNT`, `SMTP_PASS`, `EMAILS_ENABLED`, `GA4_ID`, `SMTP_ACCOUNTS_JSON`, `FERNET_KEY`, `AMBASSADOR_ENABLED`.

*(Note: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` are NOT currently set on EC2 production; live checkout uses UPI QR + 12-digit UTR & `/enroll/1999`.)*

## 4. Cron Jobs & Backups (`P0-006`, `P0-008`)

- `0 2 * * * /var/www/dbert-website-lms/deploy/backup_to_s3.sh >> /var/log/dbert_backup.log 2>&1`
- `*/15 * * * * /var/www/dbert-website-lms/deploy/run_cron_tasks.sh >> /var/log/dbert_cron.log 2>&1`
- **Action Noted (`P0-006`):** Daily backup script requires `sudo -u postgres pg_dump` (verified working: `dbert_lms_qa_baseline_20261127.dump`, `8,883,388` bytes) because `dbert_user` lacks `LOCK TABLE` privilege on legacy backup table `dbert_internship.intern_articles_backup_20261114`.
