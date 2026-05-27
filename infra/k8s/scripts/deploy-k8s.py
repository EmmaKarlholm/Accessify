#!/usr/bin/env python3


from __future__ import annotations

import base64
import os
import subprocess
import sys
import tempfile
from pathlib import Path

# Configuration

REQUIRED_ENV = [
    "KUBECONFIG_B64",
    "CI_REGISTRY",
    "REGISTRY_PULL_USER",
    "REGISTRY_PULL_TOKEN",
    "CI_REGISTRY_IMAGE",
    "KUBE_NAMESPACE",
    "IMAGE_TAG",
    "APP_HOST",
    "INSTANCE",
]


SEALED_SECRET_MANIFEST = "infra/k8s/base/00-app-secrets.sealed.yaml"

# Files in execution order. Infra first (persists, not per-instance), then migration,
INFRA_MANIFESTS = [
    "infra/k8s/base/10-postgres.yaml",
    "infra/k8s/base/11-rabbitmq.yaml",
    "infra/k8s/base/12-redis.yaml",
    "infra/k8s/base/13-browserless.yaml",
    "infra/k8s/base/14-aspire-dashboard.yaml",
    "infra/k8s/base/15-pgadmin.yaml",
]

MIGRATION_MANIFEST = "infra/k8s/base/20-migration-job.yaml"

APP_MANIFESTS = [
    "infra/k8s/base/30-server.yaml",
    "infra/k8s/base/31-realtime.yaml",
    "infra/k8s/base/32-crawler.yaml",
    "infra/k8s/base/33-accessibility-engine.yaml",
    "infra/k8s/base/34-frontend.yaml",
    "infra/k8s/base/35-proxy.yaml",
]

INGRESS_MANIFEST = "infra/k8s/base/40-ingress.yaml"

# Monitoring (ServiceMonitor, PrometheusRule, Grafana dashboard ConfigMap).
# Applied once for prod — the cluster's kube-prometheus-stack picks these up
# automatically via the `release: monitoring` label.
MONITORING_MANIFEST = "infra/k8s/base/50-monitoring.yaml"

# Base names of app deployments. Suffix with INSTANCE at runtime.
APP_DEPLOYMENT_BASES = [
    "server", "real-time", "crawler",
    "accessibility-engine", "frontend", "proxy",
]


# Helpers

def section(title: str) -> None:
    """Prints a section title visible in the CI log."""
    print(f"\n── {title} ──", flush=True)


def require_env() -> dict[str, str]:
    """Reads required env variables, exits if any are missing."""
    missing = [v for v in REQUIRED_ENV if not os.environ.get(v)]
    if missing:
        print(f"ERROR: missing required env variables: {', '.join(missing)}", file=sys.stderr)
        sys.exit(1)
    return {v: os.environ[v] for v in REQUIRED_ENV}


def require_sealed_secret() -> None:
    """Ensure the SealedSecret manifest exists before we start."""
    if not Path(SEALED_SECRET_MANIFEST).is_file():
        print(
            f"ERROR: {SEALED_SECRET_MANIFEST} is missing.\n"
            "Generate it locally and commit it:\n"
            "  python3 infra/k8s/scripts/seal-secrets.py\n"
            "  git add infra/k8s/base/00-app-secrets.sealed.yaml\n"
            "  git commit && git push",
            file=sys.stderr,
        )
        sys.exit(1)


def run(cmd: list[str], *, input_text: str | None = None, capture: bool = False) -> str:
    """Runs a command and fail-fast on non-zero exit code."""
    shown = []
    sensitive_prefixes = ("--docker-password=",)
    for arg in cmd:
        if any(arg.startswith(p) for p in sensitive_prefixes):
            key = arg.split("=", 1)[0]
            shown.append(f"{key}=<redacted>")
        else:
            shown.append(arg)
    print(f"  $ {' '.join(shown)}", flush=True)

    result = subprocess.run(
        cmd,
        input=input_text,
        text=True,
        capture_output=capture,
    )
    if result.returncode != 0:
        if capture:
            sys.stderr.write(result.stderr or "")
        sys.exit(result.returncode)
    return result.stdout if capture else ""


def kubectl(*args: str, input_text: str | None = None, capture: bool = False) -> str:
    return run(["kubectl", *args], input_text=input_text, capture=capture)


def write_kubeconfig(b64: str) -> Path:
    fd, path_str = tempfile.mkstemp(prefix="kubeconfig-", suffix=".yaml")
    os.close(fd)
    path = Path(path_str)
    path.write_bytes(base64.b64decode(b64))
    path.chmod(0o600)
    return path


def substitute(content: str, variables: dict[str, str]) -> str:
    out = content
    for var, value in variables.items():
        out = out.replace(f"${{{var}}}", value)
    return out


def apply_file(path: str, namespace: str, variables: dict[str, str] | None = None) -> None:
    """Read a manifest, substitute variables if any, and apply it to the cluster."""
    content = Path(path).read_text()
    if variables:
        content = substitute(content, variables)
    kubectl("apply", "-n", namespace, "-f", "-", input_text=content)


def dump_migration_failure(namespace: str, migration_job_name: str) -> None:
    """On migration failure, dump job description and pod logs to the CI log
    so the root cause is visible without needing to rerun anything."""
    section("Migration job FAILED — dumping job description and pod logs")
    subprocess.run(
        ["kubectl", "describe", "job", migration_job_name, "-n", namespace],
        check=False,
    )
    # Current container logs from every pod the job spawned
    subprocess.run(
        ["kubectl", "logs", "-n", namespace,
         "-l", f"job-name={migration_job_name}",
         "--all-containers=true", "--prefix=true", "--tail=-1"],
        check=False,
    )
    # Previous-container logs (restartPolicy: OnFailure means containers can
    # restart in-pod; --previous catches the logs from those earlier attempts)
    subprocess.run(
        ["kubectl", "logs", "-n", namespace,
         "-l", f"job-name={migration_job_name}",
         "--all-containers=true", "--prefix=true", "--tail=-1", "--previous"],
        check=False,
    )


# Main flow

def main() -> int:
    env = require_env()
    require_sealed_secret()

    section("Setting up kubeconfig")
    kubeconfig_path = write_kubeconfig(env["KUBECONFIG_B64"])
    os.environ["KUBECONFIG"] = str(kubeconfig_path)
    print(f"  KUBECONFIG → {kubeconfig_path}")

    section("Verifying cluster access")
    kubectl("config", "view", "--minify")
    kubectl("get", "pods", "-n", env["KUBE_NAMESPACE"])
    kubectl("auth", "can-i", "create", "deployments", "-n", env["KUBE_NAMESPACE"])

    namespace = env["KUBE_NAMESPACE"]
    instance = env["INSTANCE"]
    subst_vars = {
        "CI_REGISTRY_IMAGE": env["CI_REGISTRY_IMAGE"],
        "IMAGE_TAG": env["IMAGE_TAG"],
        "APP_HOST": env["APP_HOST"],
        "INSTANCE": instance,
    }

    app_deployments = [f"{d}-{instance}" for d in APP_DEPLOYMENT_BASES]
    migration_job_name = f"migration-{instance}"

    print(f"  INSTANCE → {instance}")
    print(f"  APP_HOST → {env['APP_HOST']}")

    section("Upserting GitLab registry pull secret (deploy-token-backed, long-lived)")
    pull_secret_yaml = run(
        [
            "kubectl", "create", "secret", "docker-registry", "gitlab-registry",
            f"--docker-server={env['CI_REGISTRY']}",
            f"--docker-username={env['REGISTRY_PULL_USER']}",
            f"--docker-password={env['REGISTRY_PULL_TOKEN']}",
            "--dry-run=client", "-o", "yaml",
        ],
        capture=True,
    )
    kubectl("apply", "-n", namespace, "-f", "-", input_text=pull_secret_yaml)

    section("Applying SealedSecret (controller decrypts → app-secrets, shared across instances)")
    apply_file(SEALED_SECRET_MANIFEST, namespace)

    section("Waiting for app-secrets to materialize (controller unsealing)")
    kubectl(
        "wait", "--for=condition=Synced",
        "sealedsecret/app-secrets", "-n", namespace, "--timeout=200s",
    )

    section("Applying shared infra manifests (postgres/rabbitmq/redis/browserless — persistent across deploys, shared across instances)")
    for f in INFRA_MANIFESTS:
        print(f"  → {f}")
        apply_file(f, namespace)

    section("Waiting for postgres to be ready")
    kubectl(
        "wait", "--for=condition=ready", "pod",
        "-l", "app=postgres", "-n", namespace, "--timeout=180s",
    )

    section(f"Running EF Core migrations (as Job {migration_job_name})")
    kubectl(
        "delete", "job", migration_job_name,
        "-n", namespace, "--ignore-not-found",
    )
    apply_file(MIGRATION_MANIFEST, namespace, subst_vars)

    section("Waiting for migration job to complete")
    wait_cmd = (
        f"kubectl wait --for=condition=complete job/{migration_job_name} -n {namespace} --timeout=600s & "
        f"kubectl wait --for=condition=failed   job/{migration_job_name} -n {namespace} --timeout=600s && exit 1 & "
        f"wait -n; code=$?; kill $(jobs -p) 2>/dev/null; exit $code"
    )
    result = subprocess.run(["bash", "-c", wait_cmd])
    if result.returncode != 0:
        dump_migration_failure(namespace, migration_job_name)
        sys.exit(1)

    section(f"Applying per-instance application deployments (suffix: -{instance})")
    for f in APP_MANIFESTS:
        print(f"  → {f}")
        apply_file(f, namespace, subst_vars)

    section("Applying per-instance ingress")
    apply_file(INGRESS_MANIFEST, namespace, subst_vars)

    if instance in ("prod", "dev"):
        section(f"Applying monitoring for instance={instance!r}")
        apply_file(MONITORING_MANIFEST, namespace, subst_vars)
    else:
        print(f"  ℹ Skipping monitoring manifest (instance={instance!r}, only applied for prod/dev)")

    section("Rolling restart so new image tag is applied (if same tag already exists)")
    for d in app_deployments:
        kubectl("rollout", "restart", "deployment", d, "-n", namespace)

    section("Waiting for rollouts")
    for d in app_deployments:
        kubectl(
            "rollout", "status", "deployment", d,
            "-n", namespace, "--timeout=180s",
        )

    section("Done")
    print(f"  App available at: https://{env['APP_HOST']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())