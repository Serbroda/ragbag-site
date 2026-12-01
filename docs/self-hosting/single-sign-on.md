---
sidebar_position: 5.5
title: Single sign-on
description: "Sign in to Ragbag with OpenID Connect: Authentik, Authelia, Keycloak, Pocket ID, Tinyauth and others – setup, accounts and single sign-on only."
---

# Single sign-on

Optional. Ragbag signs people in with any OpenID Connect provider: Authentik, Authelia, Keycloak, Pocket ID,
Tinyauth, Kanidm, Zitadel, Google, Microsoft, … The sign-in page then shows *Sign in with …* next to the password
form, or instead of it.

## At the provider

Register Ragbag as a **confidential client** (client ID and secret) with

- the redirect address `<PUBLIC_URL>/api/auth/oidc/callback`, e.g. `https://links.example.com/api/auth/oidc/callback`
- the scopes `openid`, `profile` and `email`

## In Ragbag

```ini title=".env"
PUBLIC_URL=https://links.example.com
OIDC_ISSUER=https://auth.example.com
OIDC_CLIENT_ID=…
OIDC_CLIENT_SECRET=…
# On the button: "Sign in with Authentik"
OIDC_NAME=Authentik
```

Ragbag finds everything else in the provider's `/.well-known/openid-configuration`. Write `OIDC_ISSUER` **exactly**
as the `issuer` there, including a slash at the end if it has one (Authentik:
`https://auth.example.com/application/o/ragbag/`). Ragbag talks to the provider itself, so its certificate has to
be one the server trusts (Let's Encrypt is fine, a self-signed one is not).

| Variable             | Description                                                                 | Default          |
|----------------------|-----------------------------------------------------------------------------|------------------|
| `OIDC_ISSUER`        | Address of the provider; turns single sign-on on                            | –                |
| `OIDC_CLIENT_ID`     | Client ID from the provider                                                 | –                |
| `OIDC_CLIENT_SECRET` | Client secret from the provider                                             | –                |
| `OIDC_NAME`          | Name on the button                                                          | `single sign-on` |
| `OIDC_AUTO_REGISTER` | People the provider knows create an account here, also while `REGISTRATION_ENABLED` is off | `false` |
| `OIDC_ONLY`          | No password form and no registration with a password                        | `false`          |

`PUBLIC_URL` is required with `OIDC_ISSUER`: the provider only sends people back to the address registered with it.

## Accounts

- **Existing accounts** connect themselves: sign in with the password, then *Settings → Security → Connect*.
  Accounts are never connected by their email address – whoever can set any address at the provider could
  otherwise take over accounts here.
- **New accounts:** with `OIDC_AUTO_REGISTER=true`, everybody the provider knows can create one; they choose a
  username (the provider's is proposed) and get their first space like any new account. Without it, only people
  with an [invite](../using/spaces.md#inviting-people) can. An email address of an existing account is refused.
- The provider has to tell the **email address**, which every account needs. Addresses it confirmed count as
  confirmed; others get the usual confirmation link if [email](email.md) is set up.
- Accounts made this way have **no password** until they set one under *Settings → Security*. It then confirms
  changes like creating API tokens or deleting the account.
- Signing in with the provider skips Ragbag's own two-factor authentication: the provider asks for its own.

## Only single sign-on

`OIDC_ONLY=true` hides the password form and closes registration with a password. Only
[instance admins](configuration.md) still sign in with their password (*Administrators: sign in with a password*),
in case the provider is down. Everybody else needs a connected account – connect yours before turning it on.

## Example: Tinyauth

[Tinyauth](https://tinyauth.app/docs/guides/oidc/) is an OIDC server from version 5.1. It needs HTTPS on its own
address, which becomes the issuer, and keys (`TINYAUTH_OIDC_PRIVATEKEYPATH`, `TINYAUTH_OIDC_PUBLICKEYPATH`).

Create a client:

```bash
docker run -it --rm ghcr.io/tinyauthapp/tinyauth:v5 oidc create ragbag
```

Tinyauth's settings, with the ID and secret it printed:

```ini title="Tinyauth"
TINYAUTH_OIDC_CLIENTS_RAGBAG_CLIENTID=…
TINYAUTH_OIDC_CLIENTS_RAGBAG_CLIENTSECRET=…
TINYAUTH_OIDC_CLIENTS_RAGBAG_TRUSTEDREDIRECTURIS=https://links.example.com/api/auth/oidc/callback
TINYAUTH_OIDC_CLIENTS_RAGBAG_NAME=ragbag
```

Ragbag's:

```ini title=".env"
OIDC_ISSUER=https://auth.example.com
OIDC_CLIENT_ID=…
OIDC_CLIENT_SECRET=…
OIDC_NAME=Tinyauth
```

Tinyauth derives the person's ID from the client and the username: renaming a user there (or the client) loses
the connection, which the person then makes again in the settings. Users without an email address in Tinyauth
can connect existing accounts, but not create new ones.

## Testing it

1. Sign in with your password, open *Settings → Security* and choose *Connect*.
2. Sign out and use *Sign in with …* on the sign-in page.
3. With `OIDC_AUTO_REGISTER=true`, try a user of the provider who has no account here yet: Ragbag asks for a
   username and creates the account.

If the button answers that the provider cannot be reached, Ragbag's log says why (wrong issuer, certificate, DNS).
