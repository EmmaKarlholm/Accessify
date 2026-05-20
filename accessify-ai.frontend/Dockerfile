# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=20
ARG ALPINE_VERSION=3.22


FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_TELEMETRY_DISABLED=1
ARG APP_HOST
ENV services__proxy__https__0=https://$APP_HOST
RUN npm run build

FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache tzdata
RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/.next/standalone ./
COPY --from=build --chown=appuser:appgroup /app/.next/static ./.next/static
COPY --from=build --chown=appuser:appgroup /app/public ./public

EXPOSE 3000
ENV PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1

USER appuser
CMD ["node", "server.js"]

LABEL org.opencontainers.image.title="accessify-ai-frontend" \
      org.opencontainers.image.description="Accessify AI – Next.js frontend" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"