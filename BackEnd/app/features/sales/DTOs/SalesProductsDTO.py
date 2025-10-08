# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal


class SalesProductsDTO(BaseModel):
    codigo_ptc: int
    precio_unitario: decimal.Decimal
    cantidad: int
    subtotal: Optional[decimal.Decimal] = 0
