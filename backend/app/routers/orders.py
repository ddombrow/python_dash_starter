from typing import Optional

import aiosqlite
from fastapi import APIRouter, Depends, HTTPException

from app.database import get_db
from app.schemas.order import OrderCreate, OrderRead

router = APIRouter(prefix="/orders", tags=["orders"])


@router.get("/", response_model=list[OrderRead])
async def list_orders(
    status: Optional[str] = None,
    limit: int = 50,
    db: aiosqlite.Connection = Depends(get_db),
):
    if status:
        cursor = await db.execute(
            'SELECT * FROM "order" WHERE status = ? ORDER BY created_at DESC LIMIT ?',
            (status, limit),
        )
    else:
        cursor = await db.execute(
            'SELECT * FROM "order" ORDER BY created_at DESC LIMIT ?',
            (limit,),
        )
    rows = await cursor.fetchall()
    return [OrderRead.model_validate(dict(row)) for row in rows]


@router.get("/{order_id}", response_model=OrderRead)
async def get_order(order_id: int, db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute('SELECT * FROM "order" WHERE id = ?', (order_id,))
    row = await cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Order not found")
    return OrderRead.model_validate(dict(row))


@router.post("/", response_model=OrderRead, status_code=201)
async def create_order(order_in: OrderCreate, db: aiosqlite.Connection = Depends(get_db)):
    cursor = await db.execute(
        'INSERT INTO "order" (customer_name, product, amount, status, created_at) '
        "VALUES (?, ?, ?, ?, datetime('now'))",
        (order_in.customer_name, order_in.product, order_in.amount, order_in.status),
    )
    await db.commit()
    cursor = await db.execute('SELECT * FROM "order" WHERE id = ?', (cursor.lastrowid,))
    row = await cursor.fetchone()
    assert row is not None
    return OrderRead.model_validate(dict(row))
