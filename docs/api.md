---
sidebar_position: 4
title: API
description: "Use the Ragbag REST API from scripts and apps: personal API tokens, what they may do, examples with curl and the full OpenAPI reference."
---

# API

Everything the app does goes through the REST API under `/api/v1`: every endpoint is in the
[API reference](pathname:///api/reference), generated from
[`openapi/openapi.yaml`](https://github.com/Serbroda/ragbag/blob/main/openapi/openapi.yaml). Scripts and apps use
it with a **personal API token** from *Settings → Apps & API*, sent as `Authorization: Bearer rb_…`:

```bash
TOKEN=rb_…; URL=https://app.ragbag.dev/api/v1
curl -H "Authorization: Bearer $TOKEN" $URL/spaces                         # your spaces
curl -H "Authorization: Bearer $TOKEN" $URL/spaces/<space>/collections     # the collection tree
curl -H "Authorization: Bearer $TOKEN" $URL/collections/<collection>/bookmarks
curl -H "Authorization: Bearer $TOKEN" "$URL/spaces/<space>/bookmarks/search?q=%23recipe"

# Save a link (title, description and preview are loaded from the page); needs a "read & write" token
curl -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"url":"https://example.org","tags":["later"]}' $URL/collections/<collection>/bookmarks

# Import a browser's bookmarks file
curl -H "Authorization: Bearer $TOKEN" -H "Content-Type: text/html" \
  --data-binary @bookmarks.html "$URL/collections/<collection>/import?preview=true"
```

On your own instance replace `app.ragbag.dev` with its address. It serves the API description of exactly its
version at `/api/openapi.yaml` – import it into Postman, Bruno or a code generator.

## What tokens may do

A token acts as you, with your role in each space, but only on links and collections. Out of its reach are your
account (password, two-factor authentication, tokens), the settings and members of spaces, invites, public links
and who sees a collection; collections you locked stay hidden. *Read only* tokens answer 403 to every change.

Only a hash is stored. Tokens survive a password change and end when revoked, expired or when the account is
blocked. On instances with plans, API tokens may be part of Pro.
