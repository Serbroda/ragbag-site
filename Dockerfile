# The site as a small container: built with Node, served by Caddy on port 8080.
#   docker build -t ragbag-site . && docker run -d -p 8081:8080 ragbag-site

FROM docker.io/library/node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM docker.io/library/caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /site/build /srv
USER nobody
EXPOSE 8080
HEALTHCHECK CMD wget -q --spider http://localhost:8080/ || exit 1
