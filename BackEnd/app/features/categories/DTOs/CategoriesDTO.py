# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class CategoriesDTO(BaseModel):
    nombre: str
    descripcion_ca: Optional[str] = ""
    estado: Optional[bool] = True
