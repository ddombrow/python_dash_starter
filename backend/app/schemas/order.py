from datetime import datetime

from pydantic import BaseModel


class OrderCreate(BaseModel):
    customer_name: str
    product: str
    amount: float
    status: str = "pending"


class OrderRead(BaseModel):
    id: int
    customer_name: str
    product: str
    amount: float
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}
