---
sidebar_position: 4
title: Reverse proxy
description: "Run Ragbag behind Caddy, nginx proxy manager or Traefik: the proxy configuration, security headers and rate limits."
---

# Reverse proxy

Ragbag works behind Caddy, nginx proxy manager, Traefik & co. It wants a host of its own (e.g.
`links.example.com`): the API lives under `/api`, the app everywhere else. Addresses with the `/app` prefix of
versions up to 0.30 are redirected.

```text title="Caddyfile"
links.example.com {
    reverse_proxy localhost:8080
}
```

When the proxy terminates HTTPS and sends `X-Forwarded-Proto: https`, the login cookie is marked `Secure`
automatically. Set `PUBLIC_URL` to the public address: emails and link previews in chat apps (WhatsApp, Signal,
Discord) need it, otherwise Ragbag builds it from the `Host` and `X-Forwarded-Proto` headers.

The client IP is taken from `X-Forwarded-For` only when the proxy is in your own network (loopback or private
addresses); otherwise every visitor would share the proxy's address.

## Security headers

Ragbag sets them itself, the proxy needs no extra configuration – and should not add a second
`Content-Security-Policy`, which would make the browser apply both.

| Header | Value |
|--------|-------|
| `Content-Security-Policy` | Scripts and styles only from Ragbag itself, images from anywhere (link previews and favicons), never inside a frame. API answers: `default-src 'none'` |
| `Strict-Transport-Security` | `max-age=31536000`, only when reached via HTTPS, so plain HTTP in a homelab keeps working |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `no-referrer`: opening a saved link tells the site nothing about your Ragbag |
| `X-Content-Type-Options` | `nosniff` |
| `Cross-Origin-Opener-Policy` | `same-origin` (not for the bookmarklet's window, which closes itself) |
| `Permissions-Policy` | camera, microphone, location, payment, USB and topics off |
| `Cache-Control` | `no-store` for API answers; images and assets are cached |

## Rate limits

On by default (`RATE_LIMIT_ENABLED`), kept in memory and reset by a restart. Refused requests answer `429` with a
`Retry-After` header and show up in the log with the IP.

| What                            | Limit                                | Per                     |
|---------------------------------|--------------------------------------|-------------------------|
| All API requests                | 600 at once, then 20 per second      | IP                      |
| Logins                          | 10 at once, then one every 6 seconds | IP                      |
| Failed logins                   | 10, then one every 3 minutes         | account                 |
| Registrations                   | 5, then one every 10 minutes         | IP                      |
| Password reset links            | 10, then one per minute              | IP                      |
| Changing the password           | 5, then one per minute               | user                    |
| Loading pages, images and feeds | 60, then one every 2 seconds         | user (public links: IP) |
| Reports of public links         | 5, then one every 5 minutes          | IP                      |

IPv6 addresses count by their /64.
