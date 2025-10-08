# Pydantic
from pydantic import BaseModel


class ProductsSizesColorsDTO(BaseModel):
    codigo_producto: int
    codigo_talla: int
    codigo_color: int
    stock: int = 0
