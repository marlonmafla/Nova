# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal


class RefundProductsDTO(BaseModel):
    codigo_devolucion: int
    codigo_venta_productos: int
    cantidad: int
    subtotal: Optional[decimal.Decimal]


















    