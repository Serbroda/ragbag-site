---
sidebar_position: 2
title: First start and updates
description: "The first start of a self-hosted Ragbag instance: the admin account and the setup, and how to update Ragbag later."
---

# First start and updates

## First start

The first start of an empty instance creates an **admin account** – named after the first entry of `ADMIN_USERS`,
`admin` when that is empty – with a random password in a file next to the data (never in the log):

```bash
sudo cat /var/lib/ragbag/initial-admin-password              # systemd (install.sh prints it, too)
docker compose exec app cat /data/initial-admin-password     # Docker
cat data/initial-admin-password                              # from source (or $DATA_DIR)
```

Sign in with it and choose:

- **Start fresh:** you set your own password and email address.
- **Restore a backup** of another Ragbag (see [Backups](backups.md#moving-to-another-server)), which replaces this
  account with those of the backup.

Either way the file is deleted. While `ADMIN_USERS` is empty this account is the instance admin; otherwise the
ones listed there are.

Everybody else **registers** – every account gets its own first space. Admins manage all accounts under
*Administration* in the account menu. Set `REGISTRATION_ENABLED=false` once everybody has an account if your
instance is reachable from the internet: invite links of admins still let new people register, invite links of
everybody else then only work for existing accounts.

When the server is ready, the log shows a start message with the version, the address it listens on and the most
important settings.

## Updating

Releases are git tags (`vX.Y.Z`); the account menu shows which one is running. Pull and rebuild the same way you
installed:

```bash
git pull && docker compose up -d --build                          # Docker
git pull && sudo ./scripts/install.sh --build --dir /opt/ragbag   # systemd, built in a container
```

Database migrations run on start-up, configuration and data are kept. Open apps offer a reload when the server
runs a new version. Back up first (see [Backups](backups.md)) when an update says it changes the database.
