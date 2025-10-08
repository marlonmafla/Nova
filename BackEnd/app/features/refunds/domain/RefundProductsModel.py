import decimal
from pydantic import BaseModel
# Python
from typing import Optional
import decimal


class RefundProductsModel(BaseModel):
    codigo_devolucion_productos: int
    codigo_devolucion: int
    codigo_venta_productos: int
    precio_unitario: Optional[decimal.Decimal]
    cantidad: int
    subtotal: Optional[decimal.Decimal]

    class Config:
        from_attributes = True
