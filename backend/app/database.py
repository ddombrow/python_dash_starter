import sqlite3
from pathlib import Path

import aiosqlite

from app.config import settings

# strips the "sqlite:///" prefix to get a plain file path
DB_PATH = settings.database_url.removeprefix("sqlite:///")


def init_db() -> None:
    Path(DB_PATH).parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("""
            CREATE TABLE IF NOT EXISTS "order" (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                customer_name TEXT NOT NULL,
                product     TEXT NOT NULL,
                amount      REAL NOT NULL,
                status      TEXT NOT NULL,
                created_at  TEXT NOT NULL
            )
        """)


async def get_db():
    async with aiosqlite.connect(DB_PATH) as conn:
        conn.row_factory = aiosqlite.Row
        await conn.execute("PRAGMA journal_mode=WAL")
        yield conn
