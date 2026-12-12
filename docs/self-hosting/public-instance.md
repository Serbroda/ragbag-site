---
sidebar_position: 8
title: Public instances
description: "Running a public Ragbag instance: quotas, Free and Pro plans, moderation of accounts and reported links, imprint, privacy policy and terms."
---

# Public instances

What an instance open to everybody on the internet needs: limits, moderation and legal pages. A private instance
for family and friends can skip all of this.

Protect the admin accounts as well: with `ADMIN_2FA_REQUIRED=true` the administration needs
[two-factor authentication](configuration.md#two-factor-authentication-for-admins).

## Quotas

Unlimited unless set. Reaching one answers with a message the app shows.

| Variable                      | Counts                                                                   | E.g.    |
|-------------------------------|--------------------------------------------------------------------------|---------|
| `QUOTA_LINKS_PER_USER`        | Links a user added in any space, trashed ones until the trash is emptied | `10000` |
| `QUOTA_SPACES_PER_USER`       | Spaces a user owns (the first one of a new account is always created)    | `10`    |
| `QUOTA_COLLECTIONS_PER_SPACE` | Collections of a space, trashed ones included                            | `500`   |
| `QUOTA_UPLOAD_MB_PER_USER`    | Uploaded images: avatar, space icons and preview images                  | `200`   |

Imports count as well; one that would exceed a quota is refused as a whole (the preview already says so).

## Plans

`PLANS_ENABLED=true` splits accounts into **Free** and **Pro**: the `QUOTA_*` variables are then the limits of
Free, `QUOTA_PRO_*` (same names with `PRO_`, unlimited unless set) those of Pro.

```ini title=".env"
PLANS_ENABLED=true
QUOTA_SPACES_PER_USER=2
QUOTA_UPLOAD_MB_PER_USER=50
QUOTA_PRO_UPLOAD_MB_PER_USER=1000
```

Pro are the instance admins and accounts an admin made Pro (*Administration → Accounts → Make Pro*); nothing is
sold. A space has the Pro limits when one of its owners is Pro. API tokens are part of Pro as well, unless
`PLANS_FREE_API_TOKENS=true`.

`SUPPORT_URL` (e.g. a Ko-fi page) adds a donation button next to the search and a link in the account menu.
Donations unlock nothing.

## Moderation

- **Deleting accounts:** users delete their own account; admins delete accounts under *Administration →
  Accounts*. Spaces they were the only owner of go to the member with the highest role.
- **Blocking accounts**, optionally with a reason: the account is signed out, sees the reason when signing in, and
  its public links stop working.
- **Reports:** every public link has *Report this collection* at the bottom, for anybody, without an account.
  Admins find them under *Administration → Reports* and disable the link, dismiss the report or enable a disabled
  link again. With email, admins hear about new reports, and reporter and owner learn the decision and its reasons.
  Resolved reports are deleted after 180 days.

This covers notice and action as required by the EU Digital Services Act.

## Legal pages

A public instance needs an imprint and a privacy policy (in Germany § 5 DDG and Art. 13 GDPR); terms of use are
recommended. Put them as Markdown into the data directory – `legal/imprint.md`, `legal/privacy.md`,
`legal/terms.md` (systemd: `/var/lib/ragbag/legal/`, Docker: `/data/legal/`) – or link pages elsewhere with
`IMPRINT_URL`, `PRIVACY_URL` and `TERMS_URL`.

Ragbag shows them at `/legal/…` and links them on the sign-in page, on public links and in the account menu. With
terms, registering needs accepting them. Changes to the files apply without a restart.

When the terms change, record it under *Administration*: from the day it takes effect, everybody has to accept the
new terms before going on. Announced changes show a notice in the app beforehand.

German templates for what Ragbag actually processes are in
[`docs/legal`](https://github.com/Serbroda/ragbag/tree/main/docs/legal) of the repository. They are drafts, not
legal advice.
