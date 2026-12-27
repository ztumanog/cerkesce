#!/usr/bin/env python3
"""Python companion to src/lib/governance/canonicalSafeWriter.ts (AG-DICT-CANONICAL-SAFETY-118).

Implements the exact same inter-process lock path, JSON lock schema, triple SHA-256
optimistic concurrency guard, stale/dead-PID/corrupt lock atomic reclaim, format-preserving
serialization, sibling temp file + fsync + os.replace atomic write, post-write verification,
and JSONL transaction log so Node.js/TS and Python writers share one mutual-exclusion lock.
"""

from __future__ import annotations

import errno
import hashlib
import json
import os
import re
import socket
import subprocess
import sys
import time
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Callable

DEFAULT_LOCK_TTL_MS = 5 * 60 * 1000
DEFAULT_CORRUPT_GRACE_MS = 5000


class CanonicalSafetyError(RuntimeError):
    def __init__(self, code: str, message: str, details: dict[str, Any] | None = None):
        super().__init__(f"[{code}] {message}")
        self.code = code
        self.details = details or {}


def compute_bytes_sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest().upper()


def compute_file_sha256(file_path: str | Path) -> str:
    h = hashlib.sha256()
    with open(file_path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest().upper()


def resolve_git_head(repo_root: str | Path) -> str | None:
    try:
        out = subprocess.check_output(
            ["git", "rev-parse", "HEAD"],
            cwd=str(repo_root),
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        return out if re.fullmatch(r"[0-9a-fA-F]{40}", out) else None
    except Exception:
        return None


def _normalize_path_for_hash(file_path: str | Path) -> str:
    resolved = os.path.abspath(str(file_path))
    return resolved.lower() if sys.platform == "win32" else resolved


def get_default_lock_dir(repo_root: str | Path | None = None) -> Path:
    base = Path(repo_root) if repo_root else Path.cwd()
    return base / "storage" / "locks"


def get_default_log_path(repo_root: str | Path | None = None) -> Path:
    base = Path(repo_root) if repo_root else Path.cwd()
    return base / "storage" / "logs" / "canonical_safety_log.jsonl"


def get_lock_file_path(target_path: str | Path, lock_dir: str | Path | None = None) -> Path:
    ldir = Path(lock_dir) if lock_dir else get_default_lock_dir()
    norm = _normalize_path_for_hash(target_path)
    digest = hashlib.sha256(norm.encode("utf-8")).hexdigest().upper()[:16].lower()
    return ldir / f"{digest}.lock.json"


def _is_process_alive(pid: int) -> bool:
    if not isinstance(pid, int) or pid <= 0:
        return False
    if sys.platform == "win32":
        try:
            import ctypes
            kernel32 = ctypes.windll.kernel32
            PROCESS_QUERY_LIMITED_INFORMATION = 0x1000
            handle = kernel32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid)
            if handle == 0:
                err = kernel32.GetLastError()
                return err == 5  # ERROR_ACCESS_DENIED => alive
            try:
                exit_code = ctypes.c_ulong()
                if kernel32.GetExitCodeProcess(handle, ctypes.byref(exit_code)):
                    STILL_ACTIVE = 259
                    return exit_code.value == STILL_ACTIVE
                return True
            finally:
                kernel32.CloseHandle(handle)
        except Exception:
            return True
    try:
        os.kill(pid, 0)
        return True
    except PermissionError:
        return True
    except ProcessLookupError:
        return False
    except OSError:
        return False


def append_safety_log(log_path: str | Path, entry: dict[str, Any]) -> None:
    try:
        p = Path(log_path)
        p.parent.mkdir(parents=True, exist_ok=True)
        with p.open("a", encoding="utf-8", newline="\n") as fh:
            fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except Exception:
        pass


def _parse_iso_ms(value: str) -> float | None:
    try:
        s = value.replace("Z", "+00:00")
        return datetime.fromisoformat(s).timestamp() * 1000.0
    except Exception:
        return None


def inspect_canonical_lock(
    target_path: str | Path,
    lock_dir: str | Path | None = None,
    corrupt_grace_ms: int = DEFAULT_CORRUPT_GRACE_MS,
) -> dict[str, Any]:
    lock_path = get_lock_file_path(target_path, lock_dir)
    if not lock_path.exists():
        return {"exists": False, "stale": False, "lockPath": str(lock_path)}

    now_ms = time.time() * 1000.0
    try:
        stat = lock_path.stat()
        raw = lock_path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return {"exists": False, "stale": False, "lockPath": str(lock_path)}

    try:
        parsed = json.loads(raw)
    except Exception:
        age_ms = now_ms - stat.st_mtime * 1000.0
        if age_ms >= corrupt_grace_ms:
            return {
                "exists": True,
                "stale": True,
                "staleReason": "CORRUPT_LOCK_FILE",
                "lockPath": str(lock_path),
            }
        return {
            "exists": True,
            "stale": False,
            "staleReason": "LOCK_INITIALIZING",
            "lockPath": str(lock_path),
        }

    req_ok = (
        isinstance(parsed, dict)
        and isinstance(parsed.get("lockId"), str)
        and isinstance(parsed.get("owner"), str)
        and isinstance(parsed.get("pid"), int)
        and isinstance(parsed.get("hostname"), str)
        and isinstance(parsed.get("expiresAt"), str)
    )
    if not req_ok:
        age_ms = now_ms - stat.st_mtime * 1000.0
        if age_ms >= corrupt_grace_ms:
            return {
                "exists": True,
                "stale": True,
                "staleReason": "INVALID_LOCK_SCHEMA",
                "lockPath": str(lock_path),
            }
        return {
            "exists": True,
            "stale": False,
            "staleReason": "LOCK_INITIALIZING",
            "lockPath": str(lock_path),
        }

    exp_ms = _parse_iso_ms(parsed["expiresAt"])
    if exp_ms is not None and now_ms > exp_ms:
        return {
            "exists": True,
            "stale": True,
            "staleReason": "TTL_EXPIRED",
            "record": parsed,
            "lockPath": str(lock_path),
        }

    if parsed["hostname"] == socket.gethostname() and not _is_process_alive(parsed["pid"]):
        return {
            "exists": True,
            "stale": True,
            "staleReason": "OWNER_PROCESS_DEAD",
            "record": parsed,
            "lockPath": str(lock_path),
        }

    return {"exists": True, "stale": False, "record": parsed, "lockPath": str(lock_path)}


def _try_reclaim_stale_lock(lock_path: Path) -> bool:
    reclaim_path = lock_path.with_name(f"{lock_path.name}.reclaim.{os.getpid()}.{uuid.uuid4()}")
    try:
        os.replace(lock_path, reclaim_path)
        try:
            reclaim_path.unlink()
        except OSError:
            pass
        return True
    except FileNotFoundError:
        return True
    except OSError:
        return False


def acquire_canonical_lock(
    target_path: str | Path,
    owner: str,
    lock_dir: str | Path | None = None,
    ttl_ms: int = DEFAULT_LOCK_TTL_MS,
    corrupt_grace_ms: int = DEFAULT_CORRUPT_GRACE_MS,
    head_commit: str | None = None,
    task_id: str | None = None,
    log_path: str | Path | None = None,
) -> dict[str, Any]:
    clean_owner = owner.strip()
    if not clean_owner:
        raise CanonicalSafetyError("LOCK_CONFLICT", "Lock owner must be non-empty.")

    abs_target = os.path.abspath(str(target_path))
    ldir = Path(lock_dir) if lock_dir else get_default_lock_dir()
    lpath = Path(log_path) if log_path else get_default_log_path()
    lock_path = get_lock_file_path(abs_target, ldir)
    ldir.mkdir(parents=True, exist_ok=True)

    for attempt in range(2):
        now_dt = datetime.now(timezone.utc)
        exp_dt = now_dt + timedelta(milliseconds=ttl_ms)
        record: dict[str, Any] = {
            "lockId": str(uuid.uuid4()),
            "owner": clean_owner,
            "pid": os.getpid(),
            "hostname": socket.gethostname(),
            "targetPath": abs_target,
            "acquiredAt": now_dt.isoformat().replace("+00:00", "Z"),
            "expiresAt": exp_dt.isoformat().replace("+00:00", "Z"),
            "ttlMs": ttl_ms,
            "headCommit": head_commit,
        }
        if task_id:
            record["taskId"] = task_id

        try:
            fd = os.open(str(lock_path), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            try:
                payload = json.dumps(record, ensure_ascii=False, indent=2).encode("utf-8")
                os.write(fd, payload)
                os.fsync(fd)
            finally:
                os.close(fd)
            append_safety_log(
                lpath,
                {
                    "timestamp": record["acquiredAt"],
                    "event": "LOCK_ACQUIRED",
                    "targetPath": abs_target,
                    "owner": clean_owner,
                    "pid": os.getpid(),
                    "taskId": task_id,
                    "headCommit": head_commit,
                    "lockId": record["lockId"],
                },
            )
            return {"lockPath": str(lock_path), "record": record}
        except OSError as exc:
            if exc.errno != errno.EEXIST:
                raise CanonicalSafetyError("WRITE_FAILED", f"Failed to create lock file: {exc}")

            inspection = inspect_canonical_lock(abs_target, ldir, corrupt_grace_ms)
            if not inspection["exists"]:
                continue

            if inspection["stale"] and attempt == 0:
                if not _try_reclaim_stale_lock(lock_path):
                    raise CanonicalSafetyError(
                        "STALE_LOCK_RECLAIM_FAILED",
                        f"Could not reclaim stale lock: {lock_path}",
                        {"staleReason": inspection.get("staleReason")},
                    )
                append_safety_log(
                    lpath,
                    {
                        "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                        "event": "STALE_LOCK_RECOVERED",
                        "targetPath": abs_target,
                        "owner": clean_owner,
                        "pid": os.getpid(),
                        "taskId": task_id,
                        "message": f"Recovered stale lock ({inspection.get('staleReason')})",
                    },
                )
                continue

            prev = inspection.get("record") or {}
            append_safety_log(
                lpath,
                {
                    "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                    "event": "LOCK_CONFLICT",
                    "targetPath": abs_target,
                    "owner": clean_owner,
                    "pid": os.getpid(),
                    "taskId": task_id,
                    "errorCode": "LOCK_CONFLICT",
                    "message": f"Target locked by {prev.get('owner', 'unknown')} (pid={prev.get('pid', '?')})",
                },
            )
            raise CanonicalSafetyError(
                "LOCK_CONFLICT",
                f"Canonical file is locked by {prev.get('owner', 'unknown')} (pid={prev.get('pid', '?')})",
                {"lockPath": str(lock_path), "existingLock": prev},
            )

    raise CanonicalSafetyError("LOCK_CONFLICT", f"Lock acquisition exhausted for {abs_target}")


def release_canonical_lock(handle: dict[str, Any], log_path: str | Path | None = None) -> bool:
    lock_path = Path(handle["lockPath"])
    record = handle["record"]
    try:
        if not lock_path.exists():
            return False
        parsed = json.loads(lock_path.read_text(encoding="utf-8"))
        if parsed.get("lockId") != record["lockId"]:
            return False
        lock_path.unlink()
        if log_path:
            append_safety_log(
                log_path,
                {
                    "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                    "event": "LOCK_RELEASED",
                    "targetPath": record["targetPath"],
                    "owner": record["owner"],
                    "pid": record["pid"],
                    "taskId": record.get("taskId"),
                    "lockId": record["lockId"],
                },
            )
        return True
    except Exception:
        return False


def serialize_preserving_format(data: Any, raw_text: str) -> str:
    has_bom = raw_text.startswith("\ufeff")
    no_bom = raw_text[1:] if has_bom else raw_text
    crlf = "\r\n" in no_bom
    norm = no_bom.replace("\r\n", "\n") if crlf else no_bom
    trailing_nl = norm.endswith("\n")
    body = norm[:-1] if trailing_nl else norm

    if "\n" not in body:
        out = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    elif re.match(r"^[\[{]\n  (?=\S)", body):
        out = json.dumps(data, ensure_ascii=False, indent=2)
    elif re.match(r"^[\[{]\n    (?=\S)", body):
        out = json.dumps(data, ensure_ascii=False, indent=4)
    elif re.match(r"^[\[{]\n\t(?=\S)", body):
        out = json.dumps(data, ensure_ascii=False, indent="\t")
    else:
        raise CanonicalSafetyError(
            "INVALID_JSON",
            "Unrecognized JSON formatting (expected compact/indent2/indent4/tab).",
        )

    if trailing_nl:
        out += "\n"
    if crlf:
        out = out.replace("\n", "\r\n")
    if has_bom:
        out = "\ufeff" + out
    return out


def safe_write_canonical_json(
    target_path: str | Path,
    owner: str,
    transform: Callable[[Any], Any],
    *,
    task_id: str | None = None,
    expected_base_sha256: str | None = None,
    repo_root: str | Path | None = None,
    lock_dir: str | Path | None = None,
    log_path: str | Path | None = None,
    ttl_ms: int = DEFAULT_LOCK_TTL_MS,
    require_git_head: bool = False,
    validate: Callable[[Any], list[str] | None] | None = None,
    verify_diff: Callable[[Any, Any], tuple[bool, str, int]] | None = None,
) -> dict[str, Any]:
    abs_target = Path(os.path.abspath(str(target_path)))
    rroot = Path(repo_root) if repo_root else Path.cwd()
    ldir = Path(lock_dir) if lock_dir else get_default_lock_dir(rroot)
    lpath = Path(log_path) if log_path else get_default_log_path(rroot)

    head_commit = resolve_git_head(rroot)
    if require_git_head and not head_commit:
        raise CanonicalSafetyError("GIT_HEAD_UNAVAILABLE", f"Could not determine Git HEAD in {rroot}")

    if not abs_target.exists():
        raise CanonicalSafetyError("TARGET_NOT_FOUND", f"Canonical target not found: {abs_target}")

    sha_before = compute_file_sha256(abs_target)
    if expected_base_sha256 and sha_before != expected_base_sha256.strip().upper():
        err = CanonicalSafetyError(
            "SHA_MISMATCH",
            f"Stale base SHA-256: expected {expected_base_sha256.upper()}, found {sha_before}.",
        )
        append_safety_log(
            lpath,
            {
                "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                "event": "WRITE_REJECTED",
                "targetPath": str(abs_target),
                "owner": owner,
                "pid": os.getpid(),
                "taskId": task_id,
                "headCommit": head_commit,
                "shaBefore": sha_before,
                "errorCode": err.code,
                "message": str(err),
            },
        )
        raise err

    handle = acquire_canonical_lock(
        abs_target,
        owner=owner,
        lock_dir=ldir,
        ttl_ms=ttl_ms,
        head_commit=head_commit,
        task_id=task_id,
        log_path=lpath,
    )
    tmp_path: Path | None = None
    try:
        raw_bytes = abs_target.read_bytes()
        if compute_bytes_sha256(raw_bytes) != sha_before:
            raise CanonicalSafetyError("SHA_MISMATCH", "File changed while acquiring lock.")

        raw_text = raw_bytes.decode("utf-8")
        clean_text = raw_text.lstrip("\ufeff")
        data = json.loads(clean_text)
        before_snapshot = json.loads(clean_text) if verify_diff else None

        next_data = transform(data)

        if validate:
            errs = validate(next_data) or []
            if errs:
                raise CanonicalSafetyError("SCHEMA_VALIDATION_FAILED", "; ".join(errs))

        changed_count = 0
        if verify_diff and before_snapshot is not None:
            ok, reason, changed_count = verify_diff(before_snapshot, next_data)
            if not ok:
                raise CanonicalSafetyError("UNEXPECTED_DIFF", reason)

        serialized = serialize_preserving_format(next_data, raw_text)
        json.loads(serialized.lstrip("\ufeff"))
        out_bytes = serialized.encode("utf-8")
        expected_after_sha = compute_bytes_sha256(out_bytes)

        if compute_file_sha256(abs_target) != sha_before:
            raise CanonicalSafetyError("SHA_MISMATCH", "Target file changed before temp write.")

        tmp_path = abs_target.with_name(f"{abs_target.name}.tmp.{os.getpid()}.{uuid.uuid4()}")
        with open(tmp_path, "wb") as fh:
            fh.write(out_bytes)
            fh.flush()
            os.fsync(fh.fileno())

        tmp_bytes = tmp_path.read_bytes()
        if compute_bytes_sha256(tmp_bytes) != expected_after_sha:
            raise CanonicalSafetyError("WRITE_FAILED", "Temp file SHA-256 verification failed.")
        json.loads(tmp_bytes.decode("utf-8").lstrip("\ufeff"))

        if compute_file_sha256(abs_target) != sha_before:
            raise CanonicalSafetyError("SHA_MISMATCH", "Target file changed before atomic replace.")

        os.replace(tmp_path, abs_target)
        tmp_path = None

        sha_after = compute_file_sha256(abs_target)
        if sha_after != expected_after_sha:
            raise CanonicalSafetyError("WRITE_FAILED", "Post-write SHA-256 mismatch.")

        append_safety_log(
            lpath,
            {
                "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                "event": "WRITE_SUCCESS",
                "targetPath": str(abs_target),
                "owner": owner,
                "pid": os.getpid(),
                "taskId": task_id,
                "headCommit": head_commit,
                "shaBefore": sha_before,
                "shaAfter": sha_after,
                "lockId": handle["record"]["lockId"],
                "changedCount": changed_count,
            },
        )
        return {
            "ok": True,
            "targetPath": str(abs_target),
            "headCommit": head_commit,
            "shaBefore": sha_before,
            "shaAfter": sha_after,
            "bytesWritten": len(out_bytes),
            "changedCount": changed_count,
            "logPath": str(lpath),
        }
    except Exception as exc:
        if tmp_path is not None and tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass
        code = exc.code if isinstance(exc, CanonicalSafetyError) else "WRITE_FAILED"
        append_safety_log(
            lpath,
            {
                "timestamp": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
                "event": "WRITE_REJECTED",
                "targetPath": str(abs_target),
                "owner": owner,
                "pid": os.getpid(),
                "taskId": task_id,
                "headCommit": head_commit,
                "shaBefore": sha_before,
                "lockId": handle["record"]["lockId"],
                "errorCode": code,
                "message": str(exc),
            },
        )
        raise
    finally:
        release_canonical_lock(handle, lpath)


if __name__ == "__main__":
    print("canonical_safe_writer.py ready (TS 118 lock-compatible)")
