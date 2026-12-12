---
sidebar_position: 4
title: Your account
description: "Your Ragbag account: display name, password, single sign-on, two-factor authentication, the PIN for locked collections, API tokens and deleting the account."
---

# Your account

Everything personal lives in the settings (account menu → *Settings*): profile, security, appearance, apps & API
and the account itself.

## Display name

Your username is how you sign in. A display name (optional) is what others see next to your links and reactions.

## Password

Change it in the settings. On instances with email, *Forgot your password?* on the sign-in page mails a reset
link. Without email, an admin of the instance creates a one-time reset link for you.

## Single sign-on

If your instance offers it, *Sign in with …* on the sign-in page uses your login there (Authentik, Pocket ID, …).
To use it with an account you already have, sign in with your password once and connect it under *Settings →
Security*. Accounts created this way have no password until you set one there; it confirms changes like deleting
the account. Signing in with the provider uses its two-factor authentication, not Ragbag's.

## Two-factor authentication

Turn it on under *Settings → Security* with any authenticator app (TOTP). You get ten recovery codes for a lost
phone – keep them somewhere safe. Password reset links never get around it. If you lost both app and codes, the
admin of your instance can reset it.

An instance may ask its admins to use it (`ADMIN_2FA_REQUIRED`, see
[Configuration](../self-hosting/configuration.md#two-factor-authentication-for-admins)): a notice then names the
day by which to turn it on, and afterwards the administration stays closed until it is on.

## PIN

The PIN (4–8 digits) locks and unlocks [locked collections](collections.md#locked-collections). Five wrong
attempts pause unlocking for five minutes.

## API tokens

Personal tokens for scripts, shortcuts and apps, read only or read & write, are created and revoked under
*Settings → Apps & API*. See [API](../api.md).

## Deleting your account

*Settings → Account*, with your password. Spaces only you are a member of are deleted with it; links you added
to spaces shared with others stay there, without your name. If you are the only owner of a space with other
members, make somebody else an owner first.
