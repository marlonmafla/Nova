# Pydantic
from pydantic import BaseModel
from typing import Optional


class BrandsDTO(BaseModel):
    codigo_marcas: Optional[int] = None
    nombre: str
