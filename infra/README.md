# Infra — Accessify AI

## Struktur

```
infra/
├── ci/
│   ├── docker-builds.yml          # Child pipeline: Docker image builds
│   └── deploy.yml                 # Child pipeline: Portainer deploy + cleanup
├── docker/
│   ├── docker-compose.yml         # Lokal dev (infra only: postgres, rabbitmq, redis)
│   ├── docker-compose.full.yml    # Lokal dev (hela stacken)
│   ├── docker-compose.swarm.yml   # Swarm deploy-template (envsubst)
│   ├── Dockerfile.utils           # Alpine + curl/jq/envsubst för deploy-jobb
│   ├── api/Dockerfile             # Server (REST API)
│   ├── proxy/Dockerfile           # Proxy (YARP)
│   ├── realtime/Dockerfile        # RealTime (SignalR)
│   ├── crawler/Dockerfile         # Crawler (worker)
│   ├── accessibility-engine/Dockerfile
│   ├── frontend/Dockerfile        # Next.js
│   └── migration/Dockerfile       # Alla tre migration-services
├── k8s/                           # Kubernetes manifests (Sprint 2)
│   ├── base/                      # Deployments, Services, Ingress, Secrets
│   └── scripts/                   # deploy-k8s.sh, delete-k8s.sh
├── scripts/
│   ├── deploy.sh                  # Portainer API: skapa/uppdatera stack
│   ├── delete-stack.sh            # Portainer API: ta bort stack
│   ├── dev-up.sh                  # Starta lokal dev-miljö
│   └── dev-down.sh                # Stoppa lokal dev-miljö
└── init_db/
    └── 01_schema.sql
```

## Pipeline-flöde

```
Push till valfri branch → dotnet build (~30s med cache)
MR mot dev/main         → dotnet build → Docker builds (parallellt) → Deploy till Swarm
Merge/stäng MR          → Cleanup (stack tas bort)
```

## Review-miljöer

Varje MR får en egen testmiljö: `https://accessify-ai-<branch>.doe25.swarm.chas-lab.dev`

**Om din review-miljö kraschar:** kör `git merge dev` i din branch och pusha.

## CI/CD-variabler (GitLab)

| Variabel | Syfte |
|----------|-------|
| `PORTAINER_USERNAME` | Portainer API login |
| `PORTAINER_PASSWORD` | Portainer API lösenord (masked + hidden) |

## Connection Strings (från AppHost.cs)

| Service | Nyckel |
|---------|--------|
| server | `server-db`, `messageBroker`, `cache` |
| crawler | `crawler-db`, `messageBroker` |
| accessibility-engine | `accessibility-engine-db`, `messageBroker` |
| realtime | `messageBroker` |
| migration | alla tre db-nycklar |
| proxy | `AllowedOrigins__0` |

## K8s-migration (Sprint 2)

Byt bara deploy-stegen i `infra/ci/deploy.yml` — Docker images och build pipeline förblir oförändrade.

