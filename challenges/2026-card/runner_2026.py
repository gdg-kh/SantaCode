"""
SantaCode 2026 - Dual-Sandbox JavaScript / TypeScript Card Runner (Deno + Docker)

Production / GitHub Actions (`runtime="docker-deno"`):
  Runs untrusted `card.js` / `card.ts` inside an ephemeral, network-disabled,
  read-only, non-root Docker container running `denoland/deno:alpine` with
  ZERO Deno permissions (`--no-prompt --no-config --no-remote --no-npm`) and
  a strict 5-second timeout (force-killing the container on timeout).

Local developer convenience (`runtime="auto"`):
  Uses `docker-deno` if the image is already cached locally, else local `deno`
  (zero permissions), else local `node --permission --allow-fs-read=<file>`
  (Node 22+ supports both JS and TS stripping natively).
"""

from __future__ import annotations

import os
import shutil
import subprocess
import tempfile
import time
import uuid
from dataclasses import dataclass
from pathlib import Path
from typing import List, Optional

DENO_DOCKER_IMAGE = "denoland/deno:alpine"
DEFAULT_TIMEOUT_SEC = 5.0
MAX_STDOUT_BYTES = 256 * 1024  # 256 KB stdout cap (prevents log/memory flood)
MAX_STDERR_BYTES = 16 * 1024


@dataclass
class ExecutionResult:
    ok: bool
    stdout: str = ""
    stderr: str = ""
    runtime: str = ""
    elapsed_ms: int = 0
    error: str = ""


def _sanitize_receiver_arg(receiver_id: str) -> str:
    cleaned = "".join(ch for ch in receiver_id if ch.isalnum() or ch in ("-", "_", "."))
    return cleaned[:40] or "gdg-friend"


def build_docker_deno_cmd(
    code_file: Path,
    receiver_id: str,
    image: str = DENO_DOCKER_IMAGE,
    container_name: Optional[str] = None,
) -> List[str]:
    """Builds the hardened Docker + zero-permission Deno command line."""
    abs_dir = str(code_file.resolve().parent)
    filename = code_file.name
    safe_receiver = _sanitize_receiver_arg(receiver_id)
    cmd = ["docker", "run", "--rm"]
    if container_name:
        cmd.extend(["--name", container_name])
    cmd.extend(
        [
            "--network=none",
            "--read-only",
            "--tmpfs",
            "/tmp:rw,noexec,nosuid,size=16m,mode=1777",
            "--tmpfs",
            "/deno-dir:rw,noexec,nosuid,size=32m,mode=1777",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--pids-limit=64",
            "--memory=128m",
            "--cpus=1",
            "--user",
            "65534:65534",
            "-e",
            "DENO_DIR=/deno-dir",
            "-e",
            "HOME=/tmp",
            "-v",
            f"{abs_dir}:/work:ro",
            image,
            "run",
            "--no-prompt",
            "--no-config",
            "--no-remote",
            "--no-npm",
            f"/work/{filename}",
            safe_receiver,
        ]
    )
    return cmd


def build_local_deno_cmd(code_file: Path, receiver_id: str) -> List[str]:
    safe_receiver = _sanitize_receiver_arg(receiver_id)
    return [
        "deno",
        "run",
        "--no-prompt",
        "--no-config",
        "--no-remote",
        "--no-npm",
        str(code_file.resolve()),
        safe_receiver,
    ]


def build_local_node_cmd(code_file: Path, receiver_id: str) -> List[str]:
    abs_file = str(code_file.resolve())
    safe_receiver = _sanitize_receiver_arg(receiver_id)
    return [
        "node",
        "--permission",
        f"--allow-fs-read={abs_file}",
        abs_file,
        safe_receiver,
    ]


def _has_cached_deno_image(image: str = DENO_DOCKER_IMAGE) -> bool:
    if not shutil.which("docker"):
        return False
    try:
        res = subprocess.run(
            ["docker", "image", "inspect", image],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=3,
            check=False,
        )
        return res.returncode == 0
    except Exception:
        return False


def resolve_runtime(requested: str = "auto") -> str:
    req = (requested or "auto").lower().strip()
    if req in {"docker-deno", "deno", "node"}:
        return req
    if _has_cached_deno_image():
        return "docker-deno"
    if shutil.which("deno"):
        return "deno"
    if shutil.which("node"):
        return "node"
    if shutil.which("docker"):
        return "docker-deno"
    return "deno"


def _minimal_clean_env() -> dict:
    """Strips all host secrets/tokens before invoking any local subprocess."""
    env = {"PATH": os.environ.get("PATH", "/usr/local/bin:/usr/bin:/bin")}
    for key in ("HOME", "TMPDIR", "DENO_DIR"):
        if key in os.environ:
            env[key] = os.environ[key]
    return env


def run_card_code(
    code_file: Path,
    receiver_id: str = "gdg-friend",
    runtime: str = "auto",
    timeout_sec: float = DEFAULT_TIMEOUT_SEC,
) -> ExecutionResult:
    """Executes a participant's `card.js` or `card.ts` in the selected sandbox and captures stdout."""
    if not code_file.exists() or not code_file.is_file():
        return ExecutionResult(ok=False, error=f"Code file not found: {code_file}")

    chosen = resolve_runtime(runtime)
    container_name: Optional[str] = None
    staging_ctx: Optional[tempfile.TemporaryDirectory] = None

    try:
        if chosen == "docker-deno":
            # Stage ONLY the single target code file in a 0755/0644 directory so UID 65534
            # can always read it cleanly (even when source lives in a 0700 temp folder)
            # and no sibling host files are ever exposed inside `/work`.
            staging_ctx = tempfile.TemporaryDirectory(prefix="santacode_stage_")
            stage_dir = Path(staging_ctx.name)
            os.chmod(stage_dir, 0o755)
            staged_file = stage_dir / code_file.name
            shutil.copyfile(code_file, staged_file)
            os.chmod(staged_file, 0o644)

            container_name = f"santacode-2026-{uuid.uuid4().hex[:12]}"
            cmd = build_docker_deno_cmd(staged_file, receiver_id, container_name=container_name)
            env = None  # Docker CLI needs host DOCKER_HOST/PATH; container itself gets zero host env!
        elif chosen == "deno":
            cmd = build_local_deno_cmd(code_file, receiver_id)
            env = _minimal_clean_env()
        elif chosen == "node":
            cmd = build_local_node_cmd(code_file, receiver_id)
            env = _minimal_clean_env()
        else:
            return ExecutionResult(ok=False, runtime=chosen, error=f"Unsupported runtime: {chosen}")

        start = time.monotonic()
        try:
            proc = subprocess.run(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=timeout_sec,
                env=env,
                check=False,
            )
        except FileNotFoundError:
            return ExecutionResult(
                ok=False,
                runtime=chosen,
                error=f"Runtime binary not found for '{chosen}'. Install Docker, Deno, or Node.js 22+.",
            )
        except subprocess.TimeoutExpired:
            if container_name:
                subprocess.run(
                    ["docker", "rm", "-f", container_name],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    timeout=5,
                    check=False,
                )
            elapsed = int((time.monotonic() - start) * 1000)
            return ExecutionResult(
                ok=False,
                runtime=chosen,
                elapsed_ms=elapsed,
                error=f"Execution timed out after {timeout_sec:.0f}s (check for infinite loops). / 程式執行超過 {timeout_sec:.0f} 秒上限（請檢查是否有無窮迴圈）。",
            )
        except Exception as exc:
            elapsed = int((time.monotonic() - start) * 1000)
            return ExecutionResult(ok=False, runtime=chosen, elapsed_ms=elapsed, error=f"Runner error: {exc}")

        elapsed = int((time.monotonic() - start) * 1000)
        raw_out = proc.stdout or b""
        raw_err = proc.stderr or b""

        if len(raw_out) > MAX_STDOUT_BYTES:
            return ExecutionResult(
                ok=False,
                runtime=chosen,
                elapsed_ms=elapsed,
                error=f"stdout exceeded {MAX_STDOUT_BYTES} bytes limit ({len(raw_out)} bytes). / 輸出內容超過 {MAX_STDOUT_BYTES} bytes 上限。",
            )

        stdout_text = raw_out.decode("utf-8", errors="replace")
        stderr_text = raw_err[:MAX_STDERR_BYTES].decode("utf-8", errors="replace").strip()

        if proc.returncode != 0:
            snippet = stderr_text.splitlines()[-4:] if stderr_text else []
            hint = " | ".join(snippet) if snippet else f"exit code {proc.returncode}"
            return ExecutionResult(
                ok=False,
                stdout=stdout_text,
                stderr=stderr_text,
                runtime=chosen,
                elapsed_ms=elapsed,
                error=f"Program failed in {chosen} sandbox (exit {proc.returncode}): {hint}",
            )

        return ExecutionResult(
            ok=True,
            stdout=stdout_text,
            stderr=stderr_text,
            runtime=chosen,
            elapsed_ms=elapsed,
        )
    finally:
        if staging_ctx is not None:
            staging_ctx.cleanup()
