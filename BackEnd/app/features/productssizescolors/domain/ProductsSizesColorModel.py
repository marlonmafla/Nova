# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class ProductsSizesColorsModel(BaseModel):
    codigo_ptc: int
    codigo_producto: int
    codigo_talla: int
    codigo_color: int
    stock: int

    class Config:
        from_attributes = True
