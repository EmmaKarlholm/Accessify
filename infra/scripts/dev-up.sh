#!/usr/bin/env bash
# dev-up.sh – Starting infra-services (postgres, rabbitmq, redis)
#
# Användning:
#   ./scripts/dev-up.sh                      – start
#   ./scripts/dev-up.sh --reset              – clearing volumes & restart
#   ./scripts/dev-up.sh --timeout 120        – set timeout (default: 60 seconds)
#   ./scripts/dev-up.sh --reset --timeout 90
#   ./scripts/dev-up.sh --help               – visa hjälp
#
# +-----------------------------------------------------------------------------+
# |   WARNING: BACKEND DEVS RUNNING .NET ASPIRE                                 |
# |                                                                             |
# |  DO NOT run if you are using .NET Aspire – Aspire starts                    |
# |  its own containers on the same ports (5432, 5672, 6379).                   |
# +-----------------------------------------------------------------------------+

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
COMPOSE_FILE="${ROOT_DIR}/docker/docker-compose.yml"
ENV_FILE="${REPO_ROOT}/.env"
ENV_EXAMPLE="${REPO_ROOT}/.env.example"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m'
info() { echo -e "${GREEN}[dev-up]${NC} $1"; }
warn() { echo -e "${YELLOW}[dev-up]${NC} $1"; }
error() {
  echo -e "${RED}[dev-up]${NC} $1" >&2
  exit 1
}

# Help
usage() {
  echo -e "${CYAN}USE:${NC}"
  echo "  ./scripts/dev-up.sh [flags]"
  echo ""
  echo -e "${CYAN}Flags:${NC}"
  echo "  --reset           Wipe volumes and reboot (full wipe)"
  echo "  --timeout <sek>   Max seconds to wait for healthchecks (default: 60)"
  echo "  --help            Show this help text"
  echo ""
  echo -e "${CYAN}Example:${NC}"
  echo "  ./scripts/dev-up.sh"
  echo "  ./scripts/dev-up.sh --reset"
  echo "  ./scripts/dev-up.sh --timeout 120"
  echo "  ./scripts/dev-up.sh --reset --timeout 90"
  exit 0
}

DO_RESET=false
MAX_WAIT=60

while [[ $# -gt 0 ]]; do
  case "$1" in
  --reset)
    DO_RESET=true
    shift
    ;;
  --timeout)
    [[ -z "${2:-}" ]] && error "--timeout requires a value, e.g. --timeout 120"
    [[ ! "$2" =~ ^[0-9]+$ ]] && error "--timeout must be an integer, got: '$2'"
    MAX_WAIT="$2"
    shift 2
    ;;
  --help | -h)
    usage
    ;;
  *)
    error "Unknown flag: '$1'. Run --help for usage."
    ;;
  esac
done

command -v docker >/dev/null 2>&1 || error "docker is required but missing."

# Verify that the docker daemon is running and responding
if ! docker info >/dev/null 2>&1; then
  error "Docker daemon is not responding. Is Docker Desktop running?"
fi

# Verify compose plugin
if ! docker compose version >/dev/null 2>&1; then
  error "Docker compose plugin is missing. Install Docker Desktop >= 20.10 or docker-compose-plugin."
fi

# Check python3 – used for the healthcheck loop
USE_PYTHON=false
if command -v python3 >/dev/null 2>&1; then
  USE_PYTHON=true
else
  warn "python3 missing – healthcheck loop uses simpler fallback (less accurate)."
fi

# .env management
if [[ ! -f "${ENV_FILE}" ]]; then
  if [[ -f "${ENV_EXAMPLE}" ]]; then
    cp "${ENV_EXAMPLE}" "${ENV_FILE}"
    warn ".env was missing – copied from .env.example. Review ${ENV_FILE}."
  else
    warn ".env and .env.example are missing – default values are used."
  fi
else
  info ".env found."
fi

# --reset
if [[ "${DO_RESET}" == true ]]; then
  warn "Clearing volumes (--reset) – all local data is deleted..."
  docker compose -f "${COMPOSE_FILE}" down -v --remove-orphans
  info "Volumes cleared."
fi

# Start services
info "Starting infrastructure services (postgres, rabbitmq, redis)..."
docker compose -f "${COMPOSE_FILE}" up -d --remove-orphans

# ── Healthcheck-loop ───────────────────────────────────────
info "Waiting for health checks (timeout: ${MAX_WAIT}s)..."
WAITED=0

# Helper function: counts containers that are NOT healthy
# Tries python3 if available, otherwise grep-fallback
count_unhealthy() {
  local json
  json=$(docker compose -f "${COMPOSE_FILE}" ps --format json 2>/dev/null) || echo ""

  if [[ -z "$json" ]]; then
    echo "0"
    return
  fi

  if [[ "${USE_PYTHON}" == true ]]; then
    echo "$json" | python3 -c "
import sys, json
count = 0
for line in sys.stdin:
    line = line.strip()
    if not line:
        continue
    try:
        s = json.loads(line)
        h = s.get('Health', '')
        if h and h not in ('healthy', ''):
            count += 1
    except Exception:
        pass
print(count)
" 2>/dev/null || echo "0"
  else
    # Fallback without python3: count rows with "starting" or "unhealthy"
    echo "$json" | grep -c '"Health":"starting"\|"Health":"unhealthy"' 2>/dev/null || echo "0"
  fi
}

while true; do
  NOT_HEALTHY=$(count_unhealthy)

  if [[ "${NOT_HEALTHY}" == "0" ]]; then
    break
  fi

  if [[ ${WAITED} -ge ${MAX_WAIT} ]]; then
    warn "Timeout after ${MAX_WAIT}s – not all services are healthy."
    warn "Run the following to see the status:"
    warn "  docker compose -f docker/docker-compose.yml ps"
    warn "  docker compose -f docker/docker-compose.yml logs"
    warn "Tip: increase timeout with --timeout 120"
    break
  fi

  sleep 2
  WAITED=$((WAITED + 2))
done

# Summary
echo ""
info "Infra is UP!"
echo ""
echo "  PostgreSQL   →  localhost:5432  (db: accessify-db, user: postgres)"
echo "  RabbitMQ     →  localhost:5672  (AMQP)"
echo "  RabbitMQ UI  →  http://localhost:15672  (guest / guest)"
echo "  Redis        →  localhost:6379"
echo ""
echo "  Stop:        ./scripts/dev-down.sh"
echo "  Stop+clear:  ./scripts/dev-down.sh --reset"
echo ""

