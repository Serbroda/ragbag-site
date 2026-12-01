---
sidebar_position: 6
title: Backups
description: "Back up and restore a whole Ragbag instance in one file, automatically or by hand, and move between servers or between SQLite and PostgreSQL."
---

# Backups

Ragbag backs up the whole instance into one file, the same for SQLite and PostgreSQL: every account (with its
password hash and PIN), space, collection, link, reaction, public link and image. Left out are only pending reset
and confirmation links.

- **Automatically:** with `BACKUP_KEEP=7` the server writes a backup every `BACKUP_INTERVAL_HOURS` (24) into
  `BACKUP_DIR` (`DATA_DIR/backups`: systemd `/var/lib/ragbag/backups`, Docker `/data/backups`) and keeps the
  newest 7. They are on the same disk as the database: copy them elsewhere now and then (rsync, restic, …).
- **In the app:** account menu → *Administration* → *Backup*: download one now, the stored ones, or *Back up now*.
- **On the command line**, with the same environment as the server (it may keep running):
  ```bash
  ragbag backup ragbag-backup.json.gz
  docker compose exec app ragbag backup > ragbag-backup.json.gz                           # Docker
  sudo sh -c 'set -a; . /etc/ragbag/ragbag.env; ragbag backup' > ragbag-backup.json.gz   # systemd
  ```

The file holds password hashes: keep it as safe as the database. Backups of older versions can be restored by
newer ones, which migrate them on the way.

Copying the database itself works too: for SQLite stop Ragbag and copy the file (with the `-wal` file if present)
or use `sqlite3 ragbag.db ".backup backup.db"`, for PostgreSQL `pg_dump`.

## Moving to another server

E.g. from SQLite in the homelab to PostgreSQL on a VPS:

1. On the old instance: *Download backup* (or `ragbag backup`).
2. Install the new one with an empty database and start it.
3. Sign in with the initial password (see [First start](first-start.md)) and pick *Restore a backup*. Ragbag shows
   what the file holds before replacing anything, including who will be an admin afterwards.
4. Sign in with your old account. Set `ADMIN_USERS` and `PUBLIC_URL` like before. Take the old `JWT_SECRET`
   along: authenticator apps only keep working with it (otherwise those accounts sign in with a recovery code and
   set it up again).

Instead of step 3, `ragbag restore ragbag-backup.json.gz` restores into the empty database at `DATABASE_URL`
(`-dry-run` only checks the file). A backup only ever goes into an instance without data.

## Coming from the Java version

Earlier versions of Ragbag were built with Spring Boot and used a different database schema, which the current
version refuses. Export your collections in the old version (*Export as JSON*), start the new one with an empty
database, create your spaces and import the files.
