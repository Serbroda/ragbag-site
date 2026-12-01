---
sidebar_position: 7
title: Logs and monitoring
description: "What Ragbag logs and how to rotate it, the health endpoint for monitoring and help with common problems."
---

# Logs and monitoring

## Logs

Ragbag logs one line per API request (method, path, status, duration, IP, user), logins and failed logins
(`WARN`, with the IP, usable for fail2ban), changes to spaces and memberships, imports, deletions and server
errors. Secrets never end up there: share, invite and reset links are masked, search terms and other query
parameters are left out, passwords and PINs anyway.

By default the lines go to stdout (`docker logs ragbag`, `journalctl -u ragbag -f`). With `LOG_FILE` they go to a
rotated file instead:

| Variable                           | Description                                                     | Default    |
|------------------------------------|-----------------------------------------------------------------|------------|
| `LOG_LEVEL`                        | `debug`, `info`, `warn` or `error`                              | `info`     |
| `LOG_FILE`                         | Log into this file, e.g. `/var/log/ragbag/ragbag.log` (systemd) or `/data/logs/ragbag.log` (Docker) | stdout |
| `LOG_FORMAT`                       | `text` or `json` (for Loki, Graylog & co.)                      | `text`     |
| `LOG_MAX_SIZE_MB`, `LOG_MAX_FILES` | Size per file and compressed old files kept                     | `10`, `5`  |
| `LOG_MAX_AGE_DAYS`                 | Old files are deleted after that many days (a new file starts daily) | `7`   |
| `LOG_ANONYMIZE_IP`                 | Log IPv4 addresses without the last byte, IPv6 by their /48     | `false`    |

The systemd service may only write `/var/log/ragbag/`; in Docker put the file into the data volume.

**How long logs are kept** belongs into your privacy policy, as they hold IP addresses: `LOG_FILE` keeps
`LOG_MAX_AGE_DAYS`, journald keeps whatever it keeps for all services (e.g. `MaxRetentionSec=7day` in
`/etc/systemd/journald.conf`), the compose files limit the container log to 5 × 10 MB.

With `LOG_ANONYMIZE_IP=true` fail2ban & co. cannot block single addresses anymore; the built-in rate limits still
can.

## Monitoring

`GET /api/health` answers `200 {"status":"ok","version":"…"}`, or `503` when the database does not, without a
token – for Uptime Kuma, Gatus & co. and the container's health check.

## Troubleshooting

- **"Fetch details" finds nothing in Docker/Podman:** the log says *cannot resolve host* when DNS inside the
  container does not work, often because a host firewall (e.g. UFW) blocks the container network. Allow the
  container subnets (Podman: `10.88.0.0/15`) or set public DNS servers (see `docker-compose.yaml`). The log says
  *refusing private address* for links into your own network: set `ALLOW_PRIVATE_HOSTS=true`.
- **Copying links does nothing:** browsers only allow clipboard access over HTTPS or on `localhost`. A reverse
  proxy with HTTPS fixes it.
- **Log file: permission denied:** the path is not writable for Ragbag – use one of the paths above.
