#!/usr/bin/env python3

from __future__ import annotations

import base64
import os
import subprocess
import sys
import tempfile
from pathlib import Path

REQUIRED_ENV = ["KUBECONFIG_B64", "KUBE_NAMESPACE"]

APP_DEPLOYMENTS = ["server", "real-time", "crawler", "accessibility-engine", "frontend", "proxy"]
APP_SERVICES = ["server", "real-time", "crawler", "accessibility-engine", "frontend", "proxy"]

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

    section("Setting up kubeconfig")
    kubeconfig_path = write_kubeconfig(env["KUBECONFIG_B64"])
    os.environ["KUBECONFIG"] = str(kubeconfig_path)

    section(f"Removing app deployments + services in {namespace}")
    for d in APP_DEPLOYMENTS:
        kubectl("delete", "deployment", d, "-n", namespace, "--ignore-not-found")
    for s in APP_SERVICES:
        kubectl("delete", "service", s, "-n", namespace, "--ignore-not-found")

    section("Removing migration job and ingress")
    kubectl("delete", "job", "migration", "-n", namespace, "--ignore-not-found")
    kubectl("delete", "ingress", "accessify-ingress", "-n", namespace, "--ignore-not-found")

    section("Done")
    print("  Infra (postgres/rabbitmq/redis/browserless) lämnas kvar.")
    return 0


if __name__ == "__main__":
    sys.exit(main())