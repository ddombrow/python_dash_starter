"""
Seed the database with realistic demo data.
Run with: uv run python -m app.seed
"""

import random
import sqlite3
from datetime import datetime, timedelta, timezone

from faker import Faker

from app.database import DB_PATH, init_db

fake = Faker()

PRODUCTS = [
    "Pro Subscription",
    "Team Plan",
    "Enterprise License",
    "Add-on Pack",
    "Consulting Hours",
]

STATUSES = ["pending", "processing", "shipped", "delivered"]
STATUS_WEIGHTS = [0.10, 0.15, 0.20, 0.55]

AMOUNT_RANGES = {
    "Pro Subscription": (49, 199),
    "Team Plan": (199, 599),
    "Enterprise License": (599, 1200),
    "Add-on Pack": (29, 149),
    "Consulting Hours": (150, 800),
}


def seed(n: int = 80) -> None:
    init_db()

    with sqlite3.connect(DB_PATH) as conn:
        existing = conn.execute('SELECT 1 FROM "order" LIMIT 1').fetchone()
        if existing:
            print("Database already has data. Skipping seed.")
            return

        now = datetime.now(timezone.utc)
        rows = []
        for _ in range(n):
            product = random.choice(PRODUCTS)
            lo, hi = AMOUNT_RANGES[product]
            created_at = now - timedelta(days=random.randint(0, 180))
            rows.append(
                (
                    fake.company(),
                    product,
                    round(random.uniform(lo, hi), 2),
                    random.choices(STATUSES, weights=STATUS_WEIGHTS)[0],
                    created_at.isoformat(),
                )
            )

        conn.executemany(
            'INSERT INTO "order" (customer_name, product, amount, status, created_at) '
            "VALUES (?, ?, ?, ?, ?)",
            rows,
        )
        print(f"Seeded {n} orders.")


if __name__ == "__main__":
    seed()
