# Pydantic
from pydantic import BaseModel
# Python
from typing import List, Optional
import datetime
import decimal
# Shared
from app.shared.enums.EnumSalesState import EnumSalesState


class GetOrdersDTO(BaseModel):
    codigo_venta: int
    cliente: str
    fecha_venta: datetime.datetime
    total: Optional[decimal.Decimal] = 0
    estado: Optional[EnumSalesState] = 'Pendiente'