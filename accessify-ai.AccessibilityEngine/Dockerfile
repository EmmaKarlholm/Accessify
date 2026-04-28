ARG DOTNET_VERSION=10.0
ARG ALIPINE_VERSION=3.20

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS build
WORKDIR /src

COPY accessify-ai.AccessibilityEngine/*.csproj  accessify-ai.AccessibilityEngine/
RUN dotnet restore accessify-ai.AccessibilityEngine/accessify-ai.AccessibilityEngine.csproj

COPY accessify-ai.AccessibilityEngine/  accessify-ai.AccessibilityEngine/

RUN dotnet publish accessify-ai.AccessibilityEngine/accessify-ai.AccessibilityEngine.csproj \
      -c Release -o /app/publish --no-restore -p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-alpine${ALPINE_VERSION} AS runtime
WORKDIR /app

RUN apk add --no-cache curl tzdata
RUN addgroup -S appgroup && adduser -S -G appgroup appuser

COPY --from=build --chown=appuser:appgroup /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_NOLOGO=true \
    DOTNET_CLI_TELEMETRY_OPTOUT=true

USER appuser
ENTRYPOINT ["dotnet", "accessify-ai.AccessibilityEngine.dll"]

LABEL org.opencontainers.image.title="accessify-ai-accessibility-engine" \
      org.opencontainers.image.description="Accessify AI – accessibility audit worker" \
      org.opencontainers.image.source="https://git.chas-lab.dev/chas-challenge-2026/acessify-ai" \
      org.opencontainers.image.licenses="UNLICENSED"