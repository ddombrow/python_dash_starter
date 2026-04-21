from pydantic import BaseModel


class RevenueByMonth(BaseModel):
    month: str
    revenue: float


class DashboardSummary(BaseModel):
    total_revenue: float
    total_orders: int
    avg_order_value: float
    delivered_rate: float
    revenue_by_month: list[RevenueByMonth]
    orders_by_status: dict[str, int]
