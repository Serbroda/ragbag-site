# ragbag-site

The website of [Ragbag](https://github.com/Serbroda/ragbag) at <https://ragbag.dev>: the landing page and the
documentation, built with [Docusaurus](https://docusaurus.io). The app itself runs at <https://app.ragbag.dev>
and knows nothing of this site – self-hosted instances never need it.

| Path           | What                                                              |
|----------------|-------------------------------------------------------------------|
| `src/pages/`   | The landing page (`index.tsx`)                                    |
| `docs/`        | The documentation at `/docs`, sidebar generated from the folders  |
| `static/img/`  | Logo, favicon and social preview (copied from `ui/v1/public` of the app) |

## Development

```bash
npm install
npm start          # http://localhost:3000 with hot reload
npm run build      # static site in build/, fails on broken links
npm run serve      # serve build/ locally
```

## Deployment

`npm run build` produces plain static files. The container (`Dockerfile`) builds them and serves them with Caddy
on port 8080, including compression, long caching of the hashed assets, the 404 page and redirects of old app
links (`/app/…`, `/api/…`) to app.ragbag.dev (`Caddyfile`).

On the server, next to Ragbag:

```bash
git clone <this repository> /opt/docker-services/ragbag-site && cd /opt/docker-services/ragbag-site
docker compose up -d --build        # listens on 127.0.0.1:8081
git pull && docker compose up -d --build   # update
```

The Caddy in front takes care of the domain and TLS:

```text
ragbag.dev {
    reverse_proxy 127.0.0.1:8081
}

www.ragbag.dev {
    redir https://ragbag.dev{uri} permanent
}
```

Without a container, copy `build/` to the server and use the `:8080` block of `Caddyfile` with `root` pointing
there.

## Content

The docs follow the README of the app repository; when a feature or setting changes there, update the page here
as well. Legal pages (imprint, privacy policy) are linked from the app's `/legal/…` pages.
