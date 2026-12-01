---
sidebar_position: 1
title: Installation
description: "Install Ragbag, the self-hosted bookmark manager, with Docker Compose, as a systemd service or from source – a single Go binary on SQLite or PostgreSQL."
---

# Installation

Ragbag is a single Go binary with the app built in. It runs on **SQLite** (default) or **PostgreSQL**. The
container image is about 30 MB and needs roughly 20 MB of memory.

## Docker (recommended)

```bash
git clone https://github.com/Serbroda/ragbag.git
cd ragbag
cp .env.example .env        # set JWT_SECRET (openssl rand -base64 32), ADMIN_USERS and PUBLIC_URL
docker compose up -d --build
docker compose exec app cat /data/initial-admin-password
```

Open `http://localhost:8080` and sign in with that password (see [First start](first-start.md)). The database
lives in the `ragbag-data` volume. Every setting in `.env` is passed to the container.

- **PostgreSQL** instead of SQLite: `docker compose -f docker-compose.postgres.yaml up -d --build` (set
  `DB_PASSWORD` in `.env` as well).
- **Keep the data next to the compose file:** use `./data:/data` instead of the volume (see the comment in
  `docker-compose.yaml`). The container fixes the permissions on start; on SELinux hosts (Fedora, RHEL) append
  `:Z`.
- **Without compose:**
  ```bash
  docker build -t ragbag .
  docker run -d --name ragbag -p 8080:8080 -v ragbag-data:/data -e JWT_SECRET=... ragbag
  ```

## As a systemd service

`scripts/install.sh` installs the binary as a systemd service: it starts on boot, restarts on failure and runs as
an unprivileged, sandboxed user. Running it again updates the binary and keeps your configuration.

```bash
make build                                   # bin/ragbag with the frontend embedded
sudo ./scripts/install.sh                    # binary → /usr/local/bin/ragbag
sudo ./scripts/install.sh --dir /opt/ragbag  # or → /opt/ragbag/ragbag
```

| What          | Where                                                         |
|---------------|---------------------------------------------------------------|
| Configuration | `/etc/ragbag/ragbag.env` (created with a random `JWT_SECRET`) |
| Data          | `/var/lib/ragbag`                                             |
| Logs          | `journalctl -u ragbag -f`                                     |

After changing the configuration run `sudo systemctl restart ragbag`. Further options:

```bash
sudo ./scripts/install.sh --binary ./ragbag-linux-amd64 --port 9000   # a prebuilt binary, another port
sudo ./scripts/install.sh --uninstall           # remove the service, keep data and configuration
sudo ./scripts/install.sh --uninstall --purge   # remove everything
```

**No Go, Node or make on the server?** Let the script build the binary in a container – only podman or docker is
needed:

```bash
sudo ./scripts/install.sh --build --dir /opt/ragbag   # after a git pull, the same command updates
```

Alternatively build on your machine and copy the binary: `make build-linux` creates `bin/ragbag-linux-amd64` and
`bin/ragbag-linux-arm64`.

## From source

Prerequisites: Go 1.27+, Node.js 24 (LTS) and npm.

```bash
make build                   # frontend + bin/ragbag
JWT_SECRET=$(openssl rand -base64 32) ./bin/ragbag
```

## Next steps

- [First start and updates](first-start.md)
- [Configuration](configuration.md)
- [Reverse proxy](reverse-proxy.md) for HTTPS and your own domain
