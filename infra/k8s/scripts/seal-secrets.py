#!/usr/bin/env python3

from __future__ import annotations

import base64
import os
import secrets
import shutil
import subprocess
import sys
from pathlib import Path

# Configuration 

NAMESPACE = "doe25-group-12"
SECRET_NAME = "app-secrets"

SCRIPT_DIR = Path(__file__).resolve().parent
REPO_ROOT = SCRIPT_DIR.parent.parent.parent  # scripts → k8s → infra → repo root
OUTPUT_PATH = REPO_ROOT / "infra" / "k8s" / "base" / "00-app-secrets.sealed.yaml"
CERT_PATH = SCRIPT_DIR / "sealed-secrets-cert.pem"

KEYS = {
    "postgres-password": "POSTGRES_PASSWORD",
    "rabbitmq-password": "RABBITMQ_PASSWORD",
    "browserless-token": "BROWSERLESS_TOKEN",
    "smtp-username": "SMTP_USERNAME",
    "smtp-password": "SMTP_PASSWORD",
}

REQUIRED_KEYS = {"smtp-username", "smtp-password"}

# ─── Helpers ───────────────────────────────────────────────────────────

def section(title: str) -> None:
    print(f"\n── {title} ──", flush=True)


def random_secret() -> str:
    """24 random bytes → URL-safe base64, padding stripped. ~32 chars."""
    return base64.urlsafe_b64encode(secrets.token_bytes(24)).decode().rstrip("=")


def have(binary: str) -> bool:
    return shutil.which(binary) is not None


def ensure_cert() -> None:
    """Fetch the cluster public cert if it does not already exist."""
    if CERT_PATH.exists():
        print(f"  cert already exists: {CERT_PATH}")
        return

    print(f"  {CERT_PATH.name} is missing, fetching from cluster...")
    if not os.environ.get("KUBECONFIG"):
        print(
            "ERROR: KUBECONFIG is not set. Run:\n"
            "  export KUBECONFIG=~/.kube/sam-jaudat-kubeconfig",
            file=sys.stderr,
        )
        sys.exit(1)

    result = subprocess.run(
        ["kubeseal", "--fetch-cert"],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        print(
            f"ERROR: kubeseal --fetch-cert failed:\n{result.stderr}\n\n"
            "Possible causes:\n"
            "  - Controller is listening in another namespace/name than default\n"
            "    Try: kubeseal --controller-namespace=kube-system \\\n"
            "                     --controller-name=sealed-secrets-controller \\\n"
            "                     --fetch-cert > infra/k8s/scripts/sealed-secrets-cert.pem\n"
            "  - Ask Giacomo for the cert if auto-fetch does not work",
            file=sys.stderr,
        )
        sys.exit(1)

    CERT_PATH.parent.mkdir(parents=True, exist_ok=True)
    CERT_PATH.write_text(result.stdout)
    print(f"  saved cert to {CERT_PATH}")


def resolve_values() -> dict[str, str]:
    values: dict[str, str] = {}
    for key, env_var in KEYS.items():
        if env_var in os.environ and os.environ[env_var]:
            values[key] = os.environ[env_var]
            print(f"  {key}: ← ${env_var} (env var)")
        elif key in REQUIRED_KEYS:
            print(f"ERROR: ${env_var} måste sättas — {key} kan inte vara random.", file=sys.stderr)
            sys.exit(1)
        else:
            values[key] = random_secret()
            print(f"  {key}: generated random (len={len(values[key])})")
    return values


def build_raw_secret_yaml(values: dict[str, str]) -> str:
    
    lines = [
        "apiVersion: v1",
        "kind: Secret",
        "metadata:",
        f"  name: {SECRET_NAME}",
        f"  namespace: {NAMESPACE}",
        "type: Opaque",
        "data:",
    ]
    for key, plaintext in values.items():
        b64 = base64.b64encode(plaintext.encode()).decode()
        lines.append(f"  {key}: {b64}")
    return "\n".join(lines) + "\n"


def seal(raw_yaml: str) -> str:
    """Pipe raw secret through kubeseal, return sealed YAML."""
    result = subprocess.run(
        ["kubeseal", "--format=yaml", f"--cert={CERT_PATH}"],
        input=raw_yaml,
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        print(f"ERROR: kubeseal failed:\n{result.stderr}", file=sys.stderr)
        sys.exit(1)
    return result.stdout


# Main flow 

def main() -> int:
    if not have("kubeseal"):
        print(
            "ERROR: kubeseal CLI is not installed.\n"
            "  mac:   brew install kubeseal\n"
            "  linux: https://github.com/bitnami-labs/sealed-secrets/releases",
            file=sys.stderr,
        )
        return 1

    section("Ensure sealed-secrets-cert.pem exists")
    ensure_cert()

    section("Determine secret values")
    values = resolve_values()

    section("Seal")
    raw = build_raw_secret_yaml(values)
    sealed = seal(raw)

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(sealed)
    print(f"  wrote {OUTPUT_PATH}")

    section("Done")
    print("Next steps:")
    print(f"  git add {OUTPUT_PATH.relative_to(REPO_ROOT)} \\")
    print(f"          {CERT_PATH.relative_to(REPO_ROOT)}")
    print("  git commit -m 'rotate app-secrets'")
    print("  git push")
    print()
    print(" When rotated: all envs in the namespace use new values on the next deploy.")
    print("    Pods are rolled automatically by deploy-k8s.py (kubectl rollout restart).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
