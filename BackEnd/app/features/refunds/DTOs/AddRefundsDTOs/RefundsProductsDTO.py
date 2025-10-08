# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal


class RefundProductsDTO(BaseModel):
    codigo_venta_productos: int
    precio_unitario: Optional[decimal.Decimal] = 0
    cantidad: int
    subtotal: Optional[decimal.Decimal] = 0
