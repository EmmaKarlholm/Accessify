# syntax=docker/dockerfile:1.7

ARG DOTNET_VERSION=10.0
ARG ALPINE_VERSION=3.22

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /src

COPY accessify-ai.Crawler/*.csproj          accessify-ai.Crawler/
COPY accessify-ai.ServiceDefaults/*.csproj  accessify-ai.ServiceDefaults/
RUN dotnet restore accessify-ai.Crawler/accessify-ai.Crawler.csproj

COPY accessify-ai.Crawler/          accessify-ai.Crawler/
COPY accessify-ai.ServiceDefaults/  accessify-ai.ServiceDefaults/

RUN dotnet publish accessify-ai.Crawler/accessify-ai.Crawler.csproj \
      -c Release -o /app/publish --no-restore -p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache curl tzdata

RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_NOLOGO=true \
    DOTNET_CLI_TELEMETRY_OPTOUT=true

USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.Crawler.dll"]

LABEL org.opencontainers.image.title="accessify-ai-crawler" \
      org.opencontainers.image.description="Accessify AI – page discovery worker" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"
