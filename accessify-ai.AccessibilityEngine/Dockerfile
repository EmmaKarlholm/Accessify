# syntax=docker/dockerfile:1.7

ARG DOTNET_VERSION=10.0
ARG ALPINE_VERSION=3.22

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /src

COPY accessify-ai.AccessibilityEngine/*.csproj  accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServiceDefaults/*.csproj      accessify-ai.ServiceDefaults/
RUN dotnet restore accessify-ai.AccessibilityEngine/accessify-ai.AccessibilityEngine.csproj

COPY accessify-ai.AccessibilityEngine/  accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServiceDefaults/      accessify-ai.ServiceDefaults/

RUN dotnet publish accessify-ai.AccessibilityEngine/accessify-ai.AccessibilityEngine.csproj \
      -c Release -o /app/publish --no-restore -p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache curl tzdata nodejs
RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_NOLOGO=true \
    DOTNET_CLI_TELEMETRY_OPTOUT=true \
    PLAYWRIGHT_NODEJS_PATH=/usr/bin/node

USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.AccessibilityEngine.dll"]

LABEL org.opencontainers.image.title="accessify-ai-accessibility-engine" \
      org.opencontainers.image.description="Accessify AI – accessibility audit worker" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"
