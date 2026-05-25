#!/usr/bin/env python3

from __future__ import annotations

import base64
import os
import subprocess
import sys
import tempfile
from pathlib import Path

REQUIRED_ENV = ["KUBECONFIG_B64", "KUBE_NAMESPACE", "INSTANCE"]

# Base names. Each branch's resources are suffixed with -${INSTANCE}.
APP_DEPLOYMENT_BASES = [
    "server", "real-time", "crawler",
    "accessibility-engine", "frontend", "proxy",
]
# Only services that exist (workers have no Service).
APP_SERVICE_BASES = ["server", "real-time", "frontend", "proxy"]


def section(title: str) -> None:
    print(f"\n── {title} ──", flush=True)


def require_env() -> dict[str, str]:
    missing = [v for v in REQUIRED_ENV if not os.environ.get(v)]
    if missing:
        print(f"ERROR: missing required env variables: {', '.join(missing)}", file=sys.stderr)
        sys.exit(1)
    return {v: os.environ[v] for v in REQUIRED_ENV}


def run(cmd: list[str]) -> None:
    print(f"  $ {' '.join(cmd)}", flush=True)
    result = subprocess.run(cmd, text=True)
    if result.returncode != 0:
        sys.exit(result.returncode)


def kubectl(*args: str) -> None:
    run(["kubectl", *args])


def write_kubeconfig(b64: str) -> Path:
    fd, path_str = tempfile.mkstemp(prefix="kubeconfig-", suffix=".yaml")
    os.close(fd)
    path = Path(path_str)
    path.write_bytes(base64.b64decode(b64))
    path.chmod(0o600)
    return path


def main() -> int:
    env = require_env()
    namespace = env["KUBE_NAMESPACE"]
    instance = env["INSTANCE"]

    section("Setting up kubeconfig")
    kubeconfig_path = write_kubeconfig(env["KUBECONFIG_B64"])
    os.environ["KUBECONFIG"] = str(kubeconfig_path)

    section(f"Removing app deployments + services for instance '{instance}' in {namespace}")
    for d in APP_DEPLOYMENT_BASES:
        kubectl("delete", "deployment", f"{d}-{instance}", "-n", namespace, "--ignore-not-found")
    for s in APP_SERVICE_BASES:
        kubectl("delete", "service", f"{s}-{instance}", "-n", namespace, "--ignore-not-found")

    section("Removing migration job and ingress")
    kubectl("delete", "job", f"migration-{instance}", "-n", namespace, "--ignore-not-found")
    kubectl("delete", "ingress", f"accessify-ingress-{instance}", "-n", namespace, "--ignore-not-found")

    section("Done")
    print(f"  Instance '{instance}' app-tier rensad.")
    print("  Shared infra (postgres/rabbitmq/redis/browserless) lämnas kvar.")
    return 0


if __name__ == "__main__":
    sys.exit(main())