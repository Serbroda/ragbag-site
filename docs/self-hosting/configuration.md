---
sidebar_position: 3
title: Configuration
description: "Every environment variable of a self-hosted Ragbag instance: the basics, sessions and security, and everything else from quotas to logging."
---

# Configuration

Everything is configured with environment variables: in `.env` next to the compose file, in
`/etc/ragbag/ragbag.env` for the systemd service. For local runs the server also reads `.env.local` and `.env`
from its working directory; variables set in the environment always win.

## Basics

| Variable               | Description                                                                 | Default                 |
|------------------------|-----------------------------------------------------------------------------|-------------------------|
| `JWT_SECRET`           | Signs the login tokens and encrypts two-factor secrets, at least 32 characters. **Required** | – |
| `DATABASE_URL`         | `sqlite:<file>` or `postgres://user:password@host:5432/db?sslmode=disable` | `sqlite:data/ragbag.db` (Docker: `/data/ragbag.db`) |
| `RAGBAG_ADDR`          | HTTP address                                                                | `:8080`                 |
| `PUBLIC_URL`           | Address of the instance for links in emails and chat previews, e.g. `https://ragbag.example.com`; required with email and single sign-on | – |
| `ADMIN_USERS`          | Comma-separated usernames of the instance admins                           | – (the account of the first start) |
| `DATA_DIR`             | Initial admin password, legal pages (`legal/`), backups                     | the SQLite file's directory (Docker: `/data`) |
| `REGISTRATION_ENABLED` | Whether anybody can register; when off, only with an admin's invite         | `true`                  |
| `ALLOW_PRIVATE_HOSTS`  | Let *Fetch details* and image addresses reach your own network (192.168.x.x); loopback stays blocked | `false` |

With another `JWT_SECRET` everybody has to sign in again, and accounts with two-factor authentication need a
recovery code.

## Sessions and security

| Variable                | Description                                                         | Default            |
|-------------------------|---------------------------------------------------------------------|--------------------|
| `RATE_LIMIT_ENABLED`    | Rate limits against password guessing, bot sign-ups and floods     | `true`             |
| `SECURE_COOKIE`         | Force the `Secure` flag on the login cookie (set automatically for HTTPS) | `false`      |
| `CORS_ALLOWED_ORIGINS`  | Comma-separated origins of frontends served elsewhere (dev server)  | –                  |
| `ACCESS_TOKEN_MINUTES`  | Lifetime of access tokens                                           | `15`               |
| `REFRESH_TOKEN_MINUTES` | How long you stay signed in                                         | `20160` (14 days)  |
| `ADMIN_2FA_REQUIRED`    | Instance admins need two-factor authentication for everything only admins may do | `false` |
| `ADMIN_2FA_GRACE_DAYS`  | Days an admin without it gets to set it up, counted from their next visit; `0` for none | `7` |

### Two-factor authentication for admins

An admin account can create reset links for every account and download the whole instance as a backup, so a
guessed admin password opens everything. With `ADMIN_2FA_REQUIRED=true` those powers need
[two-factor authentication](../using/account.md#two-factor-authentication):

- An admin who has not turned it on gets `ADMIN_2FA_GRACE_DAYS` to do so. Until that day a notice below the
  header names it and leads to the settings; it can be closed and returns with the next login, or when the app
  is opened 12 hours later.
- After that day the notice stays, and the administration (accounts, reset links, reports, backups) is closed
  until two-factor authentication is on. The admin's own spaces and links keep working, so nobody is locked out.
- The time is given once. Turning two-factor authentication off later, or having it reset (*Reset 2FA* in the
  accounts list, `ragbag reset-2fa <username>` on the server), closes the administration at once until it is on
  again.
- Admins who only sign in with [single sign-on](single-sign-on.md) and have no password are left to their
  provider.

It is off by default and worth turning on for an instance that is reachable from the internet.

## Dead links

Ragbag checks saved links in the background and flags the ones that are gone or unreachable (see
[Broken links](../using/collections.md#broken-links)).

| Variable                      | Description                                                         | Default            |
|-------------------------------|---------------------------------------------------------------------|--------------------|
| `LINK_CHECK_ENABLED`          | Check links and flag the dead ones; off means the instance never contacts the bookmarked sites | `true` |
| `LINK_CHECK_INTERVAL_MINUTES` | How often each link is rechecked at most                            | `10080` (7 days)   |

## Everything else

| Topic                         | Variables                                                    |
|-------------------------------|--------------------------------------------------------------|
| [Email](email.md)             | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM`, `SMTP_TLS` |
| [Single sign-on](single-sign-on.md) | `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET`, `OIDC_NAME`, `OIDC_AUTO_REGISTER`, `OIDC_ONLY` |
| [Backups](backups.md)         | `BACKUP_KEEP`, `BACKUP_INTERVAL_HOURS`, `BACKUP_DIR`         |
| [Logs](logs.md)               | `LOG_LEVEL`, `LOG_FILE`, `LOG_FORMAT`, `LOG_MAX_SIZE_MB`, `LOG_MAX_FILES`, `LOG_MAX_AGE_DAYS`, `LOG_ANONYMIZE_IP` |
| [Public instances](public-instance.md) | `QUOTA_*`, `PLANS_ENABLED`, `QUOTA_PRO_*`, `PLANS_FREE_API_TOKENS`, `SUPPORT_URL`, `IMPRINT_URL`, `PRIVACY_URL`, `TERMS_URL` |
