# Crawler
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY accessify-ai.BackendCore/accessify-ai.BackendCore.csproj      accessify-ai.BackendCore/
COPY accessify-ai.Infrastructure/accessify-ai.Infrastructure.csproj accessify-ai.Infrastructure/
COPY accessify-ai.Crawler/accessify-ai.Crawler.csproj               accessify-ai.Crawler/

RUN dotnet restore accessify-ai.Crawler/accessify-ai.Crawler.csproj

COPY accessify-ai.BackendCore/   accessify-ai.BackendCore/
COPY accessify-ai.Infrastructure/ accessify-ai.Infrastructure/
COPY accessify-ai.Crawler/        accessify-ai.Crawler/

RUN dotnet publish accessify-ai.Crawler/accessify-ai.Crawler.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app

RUN groupadd -r crawler && useradd -r -g crawler crawler

COPY --from=build /app/publish .

USER crawler
