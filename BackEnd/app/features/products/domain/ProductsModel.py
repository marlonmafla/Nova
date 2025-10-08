# Pydantic
from pydantic import BaseModel
# Python
import decimal
from typing import Optional


class ProductsModel(BaseModel):
    codigo_producto: int
    referencia: Optional[str] = None
    nombre: str
    precio_unitario: decimal.Decimal
    margen_detail: int = 20
    margen_mayorista: int = 14
    estado: bool
    codigo_categoria: int
    codigo_marca: int

    class Config:
        from_attributes = True
