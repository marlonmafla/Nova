# Pydantic
from pydantic import BaseModel
# Python
import decimal


class PurchaseProductsModel(BaseModel):
    codigo_compra_productos: int
    codigo_compra: int
    codigo_ptc: int
    precio_unitario: decimal.Decimal
    cantidad: int
    subtotal: decimal.Decimal

    class Config:
        from_attributes = True
