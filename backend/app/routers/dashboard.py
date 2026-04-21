from datetime import datetime, timedelta, timezone

import aiosqlite
from fastapi import APIRouter, Depends

from app.database import get_db
from app.schemas.dashboard import DashboardSummary

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
async def get_summary(db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute('SELECT amount, status, created_at FROM "order"')
    rows = list(await cursor.fetchall())

    total_revenue = sum(r["amount"] for r in rows)
    total_orders = len(rows)
    avg_order_value = total_revenue / total_orders if total_orders else 0
    delivered = sum(1 for r in rows if r["status"] == "delivered")
    delivered_rate = delivered / total_orders if total_orders else 0

    status_counts: dict[str, int] = {}
    for r in rows:
        status_counts[r["status"]] = status_counts.get(r["status"], 0) + 1

    now = datetime.now(timezone.utc)
    monthly: dict[str, float] = {}
    for i in range(5, -1, -1):
        label = (now - timedelta(days=30 * i)).strftime("%b %Y")
        monthly[label] = 0.0

    for r in rows:
        label = datetime.fromisoformat(r["created_at"]).strftime("%b %Y")
        if label in monthly:
            monthly[label] += r["amount"]

    return {
        "total_revenue": round(total_revenue, 2),
        "total_orders": total_orders,
        "avg_order_value": round(avg_order_value, 2),
        "delivered_rate": round(delivered_rate, 4),
        "revenue_by_month": [{"month": k, "revenue": round(v, 2)} for k, v in monthly.items()],
        "orders_by_status": status_counts,
    }
