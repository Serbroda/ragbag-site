---
sidebar_position: 5
title: Email
description: "Connect Ragbag to a mail server (SMTP) for confirming new accounts and resetting passwords, and test it with an email to yourself."
---

# Email

Optional. Without it accounts can sign in right away and instance admins hand out password reset links. With
`SMTP_HOST` (plus `SMTP_FROM` and `PUBLIC_URL`) Ragbag sends:

- **Confirmation of new accounts:** after registering, an account can sign in only once it opened the link sent to
  its address (valid 48 hours). The sign-in page offers to send it again, at most every two minutes. Accounts not
  confirmed within 7 days are deleted.
- **Password reset links:** *Forgot your password?* on the sign-in page mails a link, valid one hour, which works
  once. The answer is the same whether the account exists or not.
- **Decisions on reports** of public links, to the reporter and the person who shared it.

At most three mails go to an account per hour, whoever asks.

```ini title=".env"
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=ragbag@example.com
SMTP_PASSWORD=…
SMTP_FROM=Ragbag <ragbag@example.com>
PUBLIC_URL=https://links.example.com
```

`SMTP_TLS` is `starttls` (default, port 587), `tls` (default for port 465) or `none` (only for a relay on the same
host).

**Check the settings** under *Administration → Overview → Send a test email*: it goes to your own address while
you wait and shows the mail server's error if it fails.

Accounts that existed before email was turned on count as confirmed, and so do those waiting when it is turned
off again.
