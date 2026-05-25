# syntax=docker/dockerfile:1.7

ARG DOTNET_VERSION=10.0
ARG ALPINE_VERSION=3.22

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /src

COPY accessify-ai.Server/*.csproj           accessify-ai.Server/
COPY accessify-ai.RealTime/*.csproj         accessify-ai.RealTime/
COPY accessify-ai.ServiceDefaults/*.csproj  accessify-ai.ServiceDefaults/
RUN dotnet restore accessify-ai.RealTime/accessify-ai.RealTime.csproj

COPY accessify-ai.Server/           accessify-ai.Server/
COPY accessify-ai.RealTime/         accessify-ai.RealTime/
COPY accessify-ai.ServiceDefaults/  accessify-ai.ServiceDefaults/

RUN dotnet publish accessify-ai.RealTime/accessify-ai.RealTime.csproj \
      -c Release -o /app/publish --no-restore -p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache curl tzdata
RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/publish .

EXPOSE 5001
ENV ASPNETCORE_URLS=http://+:5001 \
    ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_NOLOGO=true \
    DOTNET_CLI_TELEMETRY_OPTOUT=true

USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.RealTime.dll"]

LABEL org.opencontainers.image.title="accessify-ai-realtime" \
      org.opencontainers.image.description="Accessify AI – SignalR/WebSocket hub" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"
