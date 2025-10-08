# Pydantic
from pydantic import BaseModel
import decimal


class PurchasesProductsDTO(BaseModel):
    codigo_ptc: int
    precio_unitario: decimal.Decimal
    cantidad: int
    subtotal: decimal.Decimal
