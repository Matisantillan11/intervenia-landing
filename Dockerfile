# Builds the prerendered landing and serves dist/ with Caddy, bound to 127.0.0.1:3100 by
# docker-compose.yml. The host's Caddy (../intervenia/deploy/Caddyfile) terminates TLS in front.

FROM node:24-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
# VITE_* are inlined at build time; they're public values, never secrets.
ARG VITE_SITE_URL
ARG VITE_APP_URL
ARG VITE_CONTACT_FORM_URL
ARG VITE_CONTACT_EMAIL
RUN pnpm build

FROM caddy:2-alpine
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
EXPOSE 3100
