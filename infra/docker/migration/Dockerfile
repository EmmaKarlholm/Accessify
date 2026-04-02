
# accessify-ai.MigrationService

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY accessify-ai.BackendCore/accessify-ai.BackendCore.csproj           accessify-ai.BackendCore/
COPY accessify-ai.Infrastructure/accessify-ai.Infrastructure.csproj     accessify-ai.Infrastructure/
COPY accessify-ai.MigrationService/accessify-ai.MigrationService.csproj accessify-ai.MigrationService/
RUN dotnet restore accessify-ai.MigrationService/accessify-ai.MigrationService.csproj
COPY accessify-ai.BackendCore/     accessify-ai.BackendCore/
COPY accessify-ai.Infrastructure/  accessify-ai.Infrastructure/
COPY accessify-ai.MigrationService/ accessify-ai.MigrationService/
RUN dotnet publish accessify-ai.MigrationService/accessify-ai.MigrationService.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
RUN groupadd -r appuser && useradd -r -g appuser appuser
COPY --from=build /app/publish .
USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.MigrationService.dll"]