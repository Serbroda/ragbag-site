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

`npm run build` produces plain static files (`/docs/api/` is `docs/api/index.html`, so any web server finds
them). Old app links (`/app/…`, `/api/…`) are sent on to app.ragbag.dev in both setups.

### Caddy on the host (recommended)

Build the files with the container's build stage – no Node on the server – and let Caddy serve them:

```bash
git clone <this repository> /opt/ragbag-site && cd /opt/ragbag-site
docker build --target build -t ragbag-site-build .
docker run --rm -v /var/www/ragbag-site:/out ragbag-site-build   # replaces the files in /var/www/ragbag-site
```

The `ragbag.dev` block for the Caddyfile is in [`Caddyfile.example`](Caddyfile.example) (compression, long
caching of the hashed assets, the 404 page, redirects); reload Caddy afterwards. Updates: `git pull` and the two
`docker` commands again, no reload needed. Building locally and `rsync -a --delete build/ server:/var/www/ragbag-site/`
works as well.

### Container

An image of about 8 MB ([static-web-server](https://static-web-server.net), configured in `sws.toml`):

```bash
docker compose up -d --build        # listens on 127.0.0.1:8081
```

```text
ragbag.dev {
    reverse_proxy 127.0.0.1:8081
}
```

## Content

The docs follow the README of the app repository; when a feature or setting changes there, update the page here
as well. Legal pages (imprint, privacy policy) are linked from the app's `/legal/…` pages.

## Search engines

Docusaurus writes the title, canonical address, social preview and `sitemap.xml` (named in `static/robots.txt`)
by itself. By hand:

- every page in `docs/` has a `description` in its front matter (up to about 160 characters, what the page
  answers) – without one the first line of the text is cut off for it
- the landing page sets its own title and description and describes Ragbag as schema.org JSON-LD
  (`structuredData` in `src/pages/index.tsx`)
- the API reference gets its title and description in `src/theme/Layout` (the Scalar plugin sets none)
