# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import datetime
import decimal
# Shared
from app.shared.enums.EnumSalesState import EnumSalesState
from app.shared.enums.EnumSalesType import EnumSalesType


class GetSalesDTO(BaseModel):
    cliente: str
    tipo_venta: Optional[EnumSalesType]
    fecha_venta: datetime.datetime
    total: Optional[decimal.Decimal] = 0
    estado: Optional[EnumSalesState] = 'Pendiente'