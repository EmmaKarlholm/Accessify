# syntax=docker/dockerfile:1.7
# accessify-ai.Proxy Dockerfile

ARG DOTNET_VERSION=10.0
ARG ALPINE_VERSION=3.20

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /src

COPY accessify-ai.Server/*.csproj  accessify-ai.Server/
COPY accessify-ai.Proxy/*.csproj   accessify-ai.Proxy/
RUN dotnet restore accessify-ai.Proxy/accessify-ai.Proxy.csproj

COPY accessify-ai.Server/  accessify-ai.Server/
COPY accessify-ai.Proxy/   accessify-ai.Proxy/

RUN dotnet publish accessify-ai.Proxy/accessify-ai.Proxy.csproj \
      -c Release -o /app/publish --no-restore -p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache curl tzdata
RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/publish .

EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080 \
    ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_NOLOGO=true \
    DOTNET_CLI_TELEMETRY_OPTOUT=true

USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.Proxy.dll"]

LABEL org.opencontainers.image.title="accessify-ai-proxy" \
      org.opencontainers.image.description="Accessify AI – YARP reverse proxy" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"