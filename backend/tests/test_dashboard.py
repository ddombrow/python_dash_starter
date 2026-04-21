import pytest

pytestmark = pytest.mark.anyio


async def test_summary_empty_db(client):
    response = await client.get("/api/dashboard/summary")
    assert response.status_code == 200
    data = response.json()
    assert data["total_revenue"] == 0
    assert data["total_orders"] == 0
    assert data["avg_order_value"] == 0
    assert data["delivered_rate"] == 0
    assert len(data["revenue_by_month"]) == 6
    assert data["orders_by_status"] == {}


async def test_summary_with_orders(client):
    await client.post(
        "/api/orders/",
        json={"customer_name": "A", "product": "X", "amount": 100.0, "status": "delivered"},
    )
    await client.post(
        "/api/orders/",
        json={"customer_name": "B", "product": "Y", "amount": 200.0, "status": "pending"},
    )

    response = await client.get("/api/dashboard/summary")
    assert response.status_code == 200
    data = response.json()
    assert data["total_orders"] == 2
    assert data["total_revenue"] == 300.0
    assert data["avg_order_value"] == 150.0
    assert data["delivered_rate"] == 0.5
