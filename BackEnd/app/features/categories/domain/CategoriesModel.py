# Pydantic
from pydantic import BaseModel
from typing import Optional


class CategoriesModel(BaseModel):
    codigo_categoria: Optional[int] = None
    nombre: str
    descripcion_ca: Optional[str] = ""
    estado: bool

    class Config:
        from_attributes = True
