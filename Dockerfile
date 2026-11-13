# Builds the site with Node and serves it with static-web-server (about 7 MB) on port 8080.
#   docker build -t ragbag-site . && docker run -d -p 8081:8080 ragbag-site
# Only the files, e.g. for a Caddy on the host (no Node needed there):
#   docker build --target build -t ragbag-site-build .
#   docker run --rm -v /var/www/ragbag-site:/out ragbag-site-build

FROM docker.io/library/node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
# Run on its own, the stage copies the site to /out (a mounted directory), replacing what was there
CMD ["sh", "-c", "find /out -mindepth 1 -delete && cp -R build/. /out/"]

FROM ghcr.io/static-web-server/static-web-server:2
COPY sws.toml /etc/sws.toml
COPY --from=build /site/build /public
ENV SERVER_CONFIG_FILE=/etc/sws.toml
USER 65534
EXPOSE 8080
