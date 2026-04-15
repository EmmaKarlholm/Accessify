# Infra — Accessify AI

## Structure

```
infra/
├── ci/
│   ├── docker-builds.yml          # Child pipeline: Docker image builds
│   └── deploy.yml                 # Child pipeline: Portainer deploy + cleanup
├── docker/
│   ├── docker-compose.yml         # Local dev (infra only: postgres, rabbitmq, redis)
│   ├── docker-compose.full.yml    # Local dev (full stack)
│   ├── docker-compose.swarm.yml   # Swarm deploy-template (envsubst)
│   ├── Dockerfile.utils           # Alpine + curl/jq/envsubst for deploy jobs
│   ├── api/Dockerfile             # Server (REST API)
│   ├── proxy/Dockerfile           # Proxy (YARP)
│   ├── realtime/Dockerfile        # RealTime (SignalR)
│   ├── crawler/Dockerfile         # Crawler (worker)
│   ├── accessibility-engine/Dockerfile
│   ├── frontend/Dockerfile        # Next.js
│   └── migration/Dockerfile       # All three migration services
├── k8s/                           # Kubernetes manifests (Sprint 2)
│   ├── base/                      # Deployments, Services, Ingress, Secrets
│   └── scripts/                   # deploy-k8s.sh, delete-k8s.sh
├── scripts/
│   ├── deploy.sh                  # Portainer API: create/update stack
│   ├── delete-stack.sh            # Portainer API: remove stack
│   ├── dev-up.sh                  # Start local dev environment
│   └── dev-down.sh                # Stop local dev environment
└── init_db/
    └── 01_schema.sql
```

## Pipeline flow

```
1. Push to any branch → dotnet build (~30s with cache)
2. MR to dev/main → dotnet build → Docker builds (parallel) → Deploy to Swarm
3. Merge/Close MR → Cleanup (stack is removed)
```

## Review Environments

Every MR gets its own test environment: `https://accessify-ai-<branch>.doe25.swarm.chas-lab.dev`

**If your review environment crashes:** run `git merge dev` in your branch and push.

## CI/CD variables (GitLab)

| Variable | Purpose |
|----------|-------|
| `PORTAINER_USERNAME` | Portainer API login |
| `PORTAINER_PASSWORD` | Portainer API password (masked + hidden) |

## Connection Strings (från AppHost.cs)

| Service | Key |
|---------|--------|
| server | `server-db`, `messageBroker`, `cache` |
| crawler | `crawler-db`, `messageBroker` |
| accessibility-engine | `accessibility-engine-db`, `messageBroker` |
| realtime | `messageBroker` |
| migration | alla tre db-nycklar |
| proxy | `AllowedOrigins__0` |


