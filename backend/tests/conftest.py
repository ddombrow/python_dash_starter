import aiosqlite
import pytest
from httpx import ASGITransport, AsyncClient

from app.database import get_db
from app.main import app

CREATE_TABLE = """
    CREATE TABLE IF NOT EXISTS "order" (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        product       TEXT NOT NULL,
        amount        REAL NOT NULL,
        status        TEXT NOT NULL,
        created_at    TEXT NOT NULL
    )
"""


@pytest.fixture
async def client():
    async with aiosqlite.connect(":memory:") as conn:
        conn.row_factory = aiosqlite.Row
        await conn.execute(CREATE_TABLE)

        async def override_get_db():
            yield conn

        app.dependency_overrides[get_db] = override_get_db

        async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
            yield ac

        app.dependency_overrides.clear()
