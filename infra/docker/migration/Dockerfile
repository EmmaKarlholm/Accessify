# accessify-ai Migration Services
# Builds all three migration services into one image with separate output dirs.

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY accessify-ai.Server/accessify-ai.Server.csproj                                             accessify-ai.Server/
COPY accessify-ai.Crawler/accessify-ai.Crawler.csproj                                           accessify-ai.Crawler/
COPY accessify-ai.AccessibilityEngine/accessify-ai.AccessibilityEngine.csproj                   accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj              accessify-ai.ServerMigrationService/
COPY accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj           accessify-ai.CrawlerMigrationService/
COPY accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj accessify-ai.AccessibilityEngineMigrationService/

RUN dotnet restore accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj
RUN dotnet restore accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj
RUN dotnet restore accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj

COPY accessify-ai.Server/                                   accessify-ai.Server/
COPY accessify-ai.Crawler/                                   accessify-ai.Crawler/
COPY accessify-ai.AccessibilityEngine/                       accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServerMigrationService/                    accessify-ai.ServerMigrationService/
COPY accessify-ai.CrawlerMigrationService/                   accessify-ai.CrawlerMigrationService/
COPY accessify-ai.AccessibilityEngineMigrationService/       accessify-ai.AccessibilityEngineMigrationService/

# Publish to SEPARATE directories to avoid appsettings conflicts
RUN dotnet publish accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj \
    -c Release -o /app/server-migration --no-restore -p:ErrorOnDuplicatePublishOutputFiles=false
RUN dotnet publish accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj \
    -c Release -o /app/crawler-migration --no-restore -p:ErrorOnDuplicatePublishOutputFiles=false
RUN dotnet publish accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj \
    -c Release -o /app/engine-migration --no-restore -p:ErrorOnDuplicatePublishOutputFiles=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN groupadd -r appuser && useradd -r -g appuser appuser

COPY --from=build /app/server-migration  ./server-migration/
COPY --from=build /app/crawler-migration ./crawler-migration/
COPY --from=build /app/engine-migration  ./engine-migration/

RUN printf '#!/bin/sh\nset -e\ndotnet /app/server-migration/accessify-ai.ServerMigrationService.dll\ndotnet /app/crawler-migration/accessify-ai.CrawlerMigrationService.dll\ndotnet /app/engine-migration/accessify-ai.AccessibilityEngineMigrationService.dll\n' > /app/run-migrations.sh \
    && chmod +x /app/run-migrations.sh

USER appuser
ENTRYPOINT ["/bin/sh", "/app/run-migrations.sh"]
