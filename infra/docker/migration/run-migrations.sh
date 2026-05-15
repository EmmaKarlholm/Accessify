#!/bin/sh
# Runs all three EF Core migrations sequentially.
# Stops on first failure (set -e). Logs which step is running so the
# CI log clearly shows the failure point.


set -eu

echo "[1/3] Running Server migrations..."
dotnet /app/server-migration/accessify-ai.ServerMigrationService.dll

echo "[2/3] Running Crawler migrations..."
dotnet /app/crawler-migration/accessify-ai.CrawlerMigrationService.dll

echo "[3/3] Running Accessibility Engine migrations..."
dotnet /app/engine-migration/accessify-ai.AccessibilityEngineMigrationService.dll

echo "All migrations completed successfully."