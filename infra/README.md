# Infra — Accessify AI

This folder contains everything needed to **build, deploy, and run** Accessify AI outside your local machine. If you're a developer working on the app, you mostly don't need to touch this — but here's what it does and how it affects you.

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


## What happens when you push code?

Every time you push to your branch, GitLab automatically runs a **pipeline** (a series of checks). Here's what it does:

```
Push to your branch
    ↓
Build the .NET code (~30 seconds)   ← Is the code valid?
    ↓ (only if you open a Merge Request)
Build Docker images for all services
    ↓
Deploy your branch to a test environment
```

### You get a free test environment per Merge Request

When you open an MR, the pipeline deploys your branch to:

```
https://accessify-ai-<your-branch-name>.doe25.swarm.chas-lab.dev
```

You can click the link in GitLab (in your MR under "View app") to test your changes live — server, database, RabbitMQ, everything running together. When the MR is merged or closed, the test environment is automatically removed.

### Why can't I merge?

GitLab blocks merging if the .NET build fails. Check the **Pipelines** tab in your MR — if the `dotnet build` job is red, your code doesn't compile. Fix it, push, and the pipeline runs again.

### My test environment is broken / crashing

This usually means your branch doesn't have the latest infra config. Fix it with:

```bash
git checkout your-branch
git merge dev
git push
```

This merges the latest `dev` into your branch, triggers a new pipeline, and deploys a fresh test environment.

```

## Running the app locally

You don't need any of the above to run the app locally — just use .NET Aspire as usual. The files in `docker/` are alternatives if you prefer Docker Compose:

```bash
# Start just the infra (postgres, rabbitmq, redis) for backend devs using Aspire
sh infra/scripts/dev-up.sh

# Stop it
sh infra/scripts/dev-down.sh
```

## Where things run

| Tool      | What it's for                          | URL                                        |
|-----------|----------------------------------------|--------------------------------------------|
| GitLab    | Code, pipelines, merge requests        | https://git.chas-lab.dev                   |
| Portainer | Manages deployed containers (Swarm)    | https://portainer.doe25.swarm.chas-lab.dev |
| Traefik   | Routes traffic + handles HTTPS certs   | https://traefik.doe25.swarm.chas-lab.dev   |

If something breaks that isn't your code, it's probably in one of these. Ping the DevOps channel.

## Contact

Ping Sam on Discord for anything infra-related.
