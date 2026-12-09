"""
FastAPI + SQLite / Turso backend cho Henry (Học tập Lớp 7):
- Mặc định cục bộ trên Mac: file SQLite data/henry_study.db (WAL mode, synchronous=FULL) + sao lưu tự động data/backups/
- Khi chạy trên Render có TURSO_DATABASE_URL & TURSO_AUTH_TOKEN: lưu trực tiếp lên Turso Cloud SQLite qua HTTP /v2/pipeline
- Lưu phân tách từng nhóm dữ liệu (core, custom_content, history, media) để ảnh nền/avatar không làm nặng các lần lưu tiến độ học
- Phục vụ giao diện tĩnh index.html, css/*, js/*
"""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import sqlite3
from contextlib import asynccontextmanager, contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Sequence

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from turso_http import TursoConnection

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
BACKUP_DIR = DATA_DIR / "backups"
DEFAULT_DB_PATH = DATA_DIR / "henry_study.db"
SCHEMA_VERSION = "2"

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS app_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS state_sections (
    section_key TEXT PRIMARY KEY,
    payload_json TEXT NOT NULL,
    payload_hash TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL
);
"""

# Keys separated into dedicated SQLite rows so large media or custom exams stay organized
MEDIA_SECTION_KEYS = ("media",)
CUSTOM_CONTENT_KEYS = ("customFlashcards", "customExams", "studyOutlines")
HISTORY_KEYS = ("examHistory", "outlineSubmissions")


def get_db_path() -> Path:
    env_path = os.environ.get("STUDY_DB_PATH")
    return Path(env_path) if env_path else DEFAULT_DB_PATH


def get_turso_config() -> tuple[str, str]:
    url = (os.environ.get("TURSO_DATABASE_URL") or "").strip()
    token = (os.environ.get("TURSO_AUTH_TOKEN") or "").strip()
    return url, token


def use_turso(db_path: Path | None = None) -> bool:
    if db_path is not None:
        return False
    url, token = get_turso_config()
    return bool(url and token)


@contextmanager
def get_conn(db_path: Path | None = None):
    if use_turso(db_path):
        url, token = get_turso_config()
        conn = TursoConnection(url, token)
        try:
            yield conn
        finally:
            conn.close()
        return

    target = db_path or get_db_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(target), timeout=15.0, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA busy_timeout = 5000;")
    conn.execute("PRAGMA synchronous = FULL;")
    try:
        yield conn
    finally:
        conn.close()


def run_batch(conn: Any, statements: Sequence[tuple[str, Sequence[Any]]]) -> list[Any]:
    if hasattr(conn, "execute_batch"):
        return conn.execute_batch(statements)
    out = []
    for sql, params in statements:
        out.append(conn.execute(sql, params))
    return out


def init_db(db_path: Path | None = None) -> None:
    is_remote = use_turso(db_path)
    with get_conn(db_path) as conn:
        if not is_remote:
            conn.execute("PRAGMA journal_mode = WAL;")
        conn.executescript(SCHEMA_SQL)
        conn.commit()


def create_db_backup(prefix: str = "auto", db_path: Path | None = None) -> str | None:
    if use_turso(db_path):
        return None
    src = db_path or get_db_path()
    if not src.exists():
        return None
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    safe_prefix = "".join(ch for ch in prefix if ch.isalnum() or ch in ("-", "_"))[:24] or "auto"
    dest = BACKUP_DIR / f"henry_study_{safe_prefix}_{stamp}.db"
    try:
        with get_conn(src) as conn:
            conn.execute("PRAGMA wal_checkpoint(PASSIVE);")
        shutil.copy2(str(src), str(dest))
    except Exception:
        return None

    # Keep at most 20 recent local backups to save disk space
    backups = sorted(BACKUP_DIR.glob("henry_study_*.db"), key=lambda p: p.stat().st_mtime, reverse=True)
    for old in backups[20:]:
        try:
            old.unlink()
        except OSError:
            pass
    return dest.name


def _split_state_sections(state_obj: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
    """Split study app state cleanly into 4 logical sections."""
    core: Dict[str, Any] = {}
    custom_content: Dict[str, Any] = {}
    history: Dict[str, Any] = {}
    media: Dict[str, Any] = {"avatar": "", "wallpaper": ""}

    for k, v in state_obj.items():
        if k in ("preBackupPrefix", "schemaVersion", "updatedAt"):
            continue
        if k in CUSTOM_CONTENT_KEYS:
            custom_content[k] = v
        elif k in HISTORY_KEYS:
            history[k] = v
        elif k == "profile" and isinstance(v, dict):
            prof_copy = dict(v)
            av = str(prof_copy.get("avatar") or "")
            if av.startswith("data:image/"):
                media["avatar"] = av
                prof_copy["avatar"] = "__MEDIA_AVATAR__"
            core["profile"] = prof_copy
        elif k == "appearance" and isinstance(v, dict):
            ap_copy = dict(v)
            wp = str(ap_copy.get("wallpaper") or "")
            if wp.startswith("data:image/"):
                media["wallpaper"] = wp
                ap_copy["wallpaper"] = "__MEDIA_WALLPAPER__"
            core["appearance"] = ap_copy
        else:
            core[k] = v

    return {
        "core": core,
        "custom_content": custom_content,
        "history": history,
        "media": media,
    }


def _merge_state_sections(sections: Dict[str, Dict[str, Any]]) -> Dict[str, Any]:
    """Reassemble sections back into the unified frontend Study7 state object."""
    merged: Dict[str, Any] = {}
    core = sections.get("core") or {}
    custom_content = sections.get("custom_content") or {}
    history = sections.get("history") or {}
    media = sections.get("media") or {}

    merged.update(core)
    merged.update(custom_content)
    merged.update(history)

    if isinstance(merged.get("profile"), dict):
        prof = dict(merged["profile"])
        if prof.get("avatar") == "__MEDIA_AVATAR__":
            prof["avatar"] = media.get("avatar") or ""
        merged["profile"] = prof

    if isinstance(merged.get("appearance"), dict):
        ap = dict(merged["appearance"])
        if ap.get("wallpaper") == "__MEDIA_WALLPAPER__":
            ap["wallpaper"] = media.get("wallpaper") or ""
        merged["appearance"] = ap

    return merged


def _sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:24]


def read_state(db_path: Path | None = None) -> Dict[str, Any]:
    storage = "turso" if use_turso(db_path) else "sqlite"
    with get_conn(db_path) as conn:
        meta_rows = conn.execute("SELECT key, value FROM app_meta").fetchall()
        meta = {r["key"]: r["value"] for r in meta_rows}
        if meta.get("initialized") != "1":
            return {
                "initialized": False,
                "storage": storage,
                "updatedAt": None,
                "state": None,
            }

        sec_rows = conn.execute("SELECT section_key, payload_json FROM state_sections").fetchall()
        sections: Dict[str, Dict[str, Any]] = {}
        for r in sec_rows:
            try:
                sections[r["section_key"]] = json.loads(r["payload_json"])
            except Exception:
                sections[r["section_key"]] = {}

        state = _merge_state_sections(sections)
        if meta.get("updated_at"):
            state["updatedAt"] = meta["updated_at"]
        return {
            "initialized": True,
            "storage": storage,
            "updatedAt": meta.get("updated_at"),
            "schemaVersion": meta.get("schema_version") or SCHEMA_VERSION,
            "state": state,
        }


def write_state(payload: Dict[str, Any], db_path: Path | None = None) -> str:
    updated_at = str(payload.get("updatedAt") or datetime.now(timezone.utc).isoformat())
    sections = _split_state_sections(payload)
    is_remote = use_turso(db_path)

    with get_conn(db_path) as conn:
        existing_hashes: Dict[str, str] = {}
        try:
            rows = conn.execute("SELECT section_key, payload_hash FROM state_sections").fetchall()
            existing_hashes = {r["section_key"]: r["payload_hash"] for r in rows}
        except Exception:
            existing_hashes = {}

        stmts: list[tuple[str, Sequence[Any]]] = []
        for sec_key, sec_obj in sections.items():
            raw_json = json.dumps(sec_obj, ensure_ascii=False, separators=(",", ":"))
            h = _sha256_text(raw_json)
            if existing_hashes.get(sec_key) != h:
                stmts.append(
                    (
                        """
                        INSERT INTO state_sections (section_key, payload_json, payload_hash, updated_at)
                        VALUES (?, ?, ?, ?)
                        ON CONFLICT(section_key) DO UPDATE SET
                            payload_json = excluded.payload_json,
                            payload_hash = excluded.payload_hash,
                            updated_at = excluded.updated_at
                        """,
                        (sec_key, raw_json, h, updated_at),
                    )
                )

        stmts.extend(
            [
                ("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('initialized', '1')", ()),
                ("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('schema_version', ?)", (SCHEMA_VERSION,)),
                ("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('updated_at', ?)", (updated_at,)),
            ]
        )

        if is_remote:
            run_batch(conn, [("BEGIN", ())] + stmts + [("COMMIT", ())])
        else:
            try:
                conn.execute("BEGIN IMMEDIATE")
                run_batch(conn, stmts)
                conn.commit()
            except Exception:
                conn.rollback()
                raise

    return updated_at


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    if not use_turso():
        create_db_backup("boot")
    yield
    if not use_turso():
        with get_conn() as conn:
            conn.execute("PRAGMA wal_checkpoint(TRUNCATE);")


app = FastAPI(title="Henry Study 7 — SQLite & Turso Cloud", lifespan=lifespan)


@app.middleware("http")
async def no_cache_static(request: Request, call_next):
    response = await call_next(request)
    p = request.url.path
    if p == "/" or p == "/index.html" or p.startswith("/css/") or p.startswith("/js/"):
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
    return response


@app.get("/")
@app.get("/index.html")
def serve_index():
    return FileResponse(str(BASE_DIR / "index.html"))


app.mount("/css", StaticFiles(directory=str(BASE_DIR / "css")), name="css")
app.mount("/js", StaticFiles(directory=str(BASE_DIR / "js")), name="js")


@app.get("/api/health")
def health():
    if use_turso():
        url, _ = get_turso_config()
        return {"status": "ok", "storage": "turso", "db": url}
    return {"status": "ok", "storage": "sqlite", "db": str(get_db_path())}


@app.get("/api/state")
def api_get_state():
    return read_state()


@app.put("/api/state")
async def api_put_state(request: Request):
    try:
        payload = await request.json()
    except Exception as exc:
        raise HTTPException(status_code=400, detail="JSON không hợp lệ") from exc
    if not isinstance(payload, dict):
        raise HTTPException(status_code=400, detail="Dữ liệu không hợp lệ")
    if payload.get("preBackupPrefix"):
        create_db_backup(str(payload["preBackupPrefix"]))
    updated_at = write_state(payload)
    storage = "turso" if use_turso() else "sqlite"
    return {"ok": True, "updatedAt": updated_at, "storage": storage}


@app.post("/api/backup")
def api_create_backup():
    fname = create_db_backup("manual")
    return {"ok": True, "filename": fname}


@app.get("/api/export")
def api_export_backup():
    data = read_state()
    payload = {
        "app": "HENRY_STUDY_7",
        "schemaVersion": int(SCHEMA_VERSION),
        "exportedAt": datetime.now(timezone.utc).isoformat(),
        "data": data.get("state") or {},
    }
    return JSONResponse(
        content=payload,
        headers={
            "Content-Disposition": f'attachment; filename="henry-study-backup-{datetime.now().strftime("%Y%m%d")}.json"'
        },
    )
