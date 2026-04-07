# accessify-ai Migration Services
# Builds all three migration services into one image.
# Each migration service depends on its parent project:
#   - ServerMigrationService → Server
#   - CrawlerMigrationService → Crawler
#   - AccessibilityEngineMigrationService → AccessibilityEngine

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy all csproj files for restore
COPY accessify-ai.Server/accessify-ai.Server.csproj                                             accessify-ai.Server/
COPY accessify-ai.Crawler/accessify-ai.Crawler.csproj                                           accessify-ai.Crawler/
COPY accessify-ai.AccessibilityEngine/accessify-ai.AccessibilityEngine.csproj                   accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj              accessify-ai.ServerMigrationService/
COPY accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj           accessify-ai.CrawlerMigrationService/
COPY accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj accessify-ai.AccessibilityEngineMigrationService/

RUN dotnet restore accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj
RUN dotnet restore accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj
RUN dotnet restore accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj

# Copy all source
COPY accessify-ai.Server/                                   accessify-ai.Server/
COPY accessify-ai.Crawler/                                   accessify-ai.Crawler/
COPY accessify-ai.AccessibilityEngine/                       accessify-ai.AccessibilityEngine/
COPY accessify-ai.ServerMigrationService/                    accessify-ai.ServerMigrationService/
COPY accessify-ai.CrawlerMigrationService/                   accessify-ai.CrawlerMigrationService/
COPY accessify-ai.AccessibilityEngineMigrationService/       accessify-ai.AccessibilityEngineMigrationService/

RUN dotnet publish accessify-ai.ServerMigrationService/accessify-ai.ServerMigrationService.csproj \
    -c Release -o /app/publish --no-restore
RUN dotnet publish accessify-ai.CrawlerMigrationService/accessify-ai.CrawlerMigrationService.csproj \
    -c Release -o /app/publish --no-restore
RUN dotnet publish accessify-ai.AccessibilityEngineMigrationService/accessify-ai.AccessibilityEngineMigrationService.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN groupadd -r appuser && useradd -r -g appuser appuser
COPY --from=build /app/publish .
USER appuser

ENTRYPOINT ["dotnet", "accessify-ai.ServerMigrationService.dll"]
