#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
COMPOSE_FILE="${ROOT_DIR}/docker/docker-compose.yml"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'
info() { echo -e "${GREEN}[dev-down]${NC} $1"; }
warn() { echo -e "${YELLOW}[dev-down]${NC} $1"; }

command -v docker >/dev/null 2>&1 || {
  echo "docker missing" >&2
  exit 1
}

if [[ "${1:-}" == "--reset" ]]; then
  warn ""Wipes volumes - all local data is removed.""
  docker compose -f "${COMPOSE_FILE}" down -v --remove-orphans
  info "Containers and vollumes is removed"
else
  docker compose -f "${COMPOSE_FILE}" down --remove-orphans
  info "Containers stopped. Volumes preserved."
fi
