import pytest

pytestmark = pytest.mark.anyio


async def test_list_orders_empty(client):
    response = await client.get("/api/orders/")
    assert response.status_code == 200
    assert response.json() == []


async def test_create_order(client):
    payload = {"customer_name": "Acme Corp", "product": "Widget", "amount": 99.99}
    response = await client.post("/api/orders/", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["customer_name"] == "Acme Corp"
    assert data["product"] == "Widget"
    assert data["amount"] == 99.99
    assert data["status"] == "pending"
    assert "id" in data
    assert "created_at" in data


async def test_get_order(client):
    create = await client.post(
        "/api/orders/",
        json={"customer_name": "Acme Corp", "product": "Widget", "amount": 49.00},
    )
    order_id = create.json()["id"]

    response = await client.get(f"/api/orders/{order_id}")
    assert response.status_code == 200
    assert response.json()["id"] == order_id


async def test_get_order_not_found(client):
    response = await client.get("/api/orders/99999")
    assert response.status_code == 404


async def test_list_orders_filter_by_status(client):
    await client.post(
        "/api/orders/",
        json={"customer_name": "A", "product": "X", "amount": 10.0, "status": "pending"},
    )
    await client.post(
        "/api/orders/",
        json={"customer_name": "B", "product": "Y", "amount": 20.0, "status": "delivered"},
    )

    response = await client.get("/api/orders/?status=delivered")
    assert response.status_code == 200
    orders = response.json()
    assert len(orders) == 1
    assert orders[0]["status"] == "delivered"
