# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal


class SaleProductsModel(BaseModel):
    codigo_venta_productos: int
    codigo_venta: int
    codigo_ptc: int
    precio_unitario: Optional[decimal.Decimal]
    cantidad: int
    subtotal: Optional[decimal.Decimal]

    class Config:
        from_attributes = True
