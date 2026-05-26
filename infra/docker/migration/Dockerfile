# syntax=docker/dockerfile:1.7
# Migration runner Dockerfile – runs EF Core migrations for all projects on startup, then exits

ARG DOTNET_VERSION=10.0
ARG ALPINE_VERSION=3.22


FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /src

# All csproj's first - restore cache survives source changes
COPY accessify-ai.Server/*.csproj                                accessify-ai.Server/
COPY accessify-ai.Crawler/*.csproj                               accessify-ai.Crawler/
COPY accessify-ai.AccessibilityEngine/*.csproj                   accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServiceDefaults/*.csproj                       accessify-ai.ServiceDefaults/
COPY accessify-ai.ServerMigrationService/*.csproj                accessify-ai.ServerMigrationService/
COPY accessify-ai.CrawlerMigrationService/*.csproj               accessify-ai.CrawlerMigrationService/
COPY accessify-ai.AccessibilityEngineMigrationService/*.csproj   accessify-ai.AccessibilityEngineMigrationService/

RUN dotnet restore accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj && \
    dotnet restore accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj && \
    dotnet restore accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj

# Source – migration services depend on the backend projects' DbContexts,
# which in turn depend on ServiceDefaults.
COPY accessify-ai.Server/                                accessify-ai.Server/
COPY accessify-ai.Crawler/                               accessify-ai.Crawler/
COPY accessify-ai.AccessibilityEngine/                   accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServiceDefaults/                       accessify-ai.ServiceDefaults/
COPY accessify-ai.ServerMigrationService/                accessify-ai.ServerMigrationService/
COPY accessify-ai.CrawlerMigrationService/               accessify-ai.CrawlerMigrationService/
COPY accessify-ai.AccessibilityEngineMigrationService/   accessify-ai.AccessibilityEngineMigrationService/

# Publish to separate dirs to avoid appsettings collisions
RUN dotnet publish accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj \
      -c Release -o /app/server-migration  --no-restore \
      -p:ErrorOnDuplicatePublishOutputFiles=false -p:UseAppHost=false && \
    dotnet publish accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj \
      -c Release -o /app/crawler-migration --no-restore \
      -p:ErrorOnDuplicatePublishOutputFiles=false -p:UseAppHost=false && \
    dotnet publish accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj \
      -c Release -o /app/engine-migration  --no-restore \
      -p:ErrorOnDuplicatePublishOutputFiles=false -p:UseAppHost=false


FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache tzdata
RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/server-migration  ./server-migration/
COPY --from=build --chown=appuser:appgroup /app/crawler-migration ./crawler-migration/
COPY --from=build --chown=appuser:appgroup /app/engine-migration  ./engine-migration/

COPY --chown=appuser:appgroup infra/docker/migration/run-migrations.sh /app/run-migrations.sh
RUN chmod +x /app/run-migrations.sh

ENV DOTNET_NOLOGO=true \
    DOTNET_CLI_TELEMETRY_OPTOUT=true

USER appuser
ENTRYPOINT ["/app/run-migrations.sh"]

LABEL org.opencontainers.image.title="accessify-ai-migration" \
      org.opencontainers.image.description="Accessify AI – EF Core migration runner" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"
