# Pydantic
from pydantic import BaseModel


class SizesModel(BaseModel):
    codigo_talla: int
    medida: str

    class Config:
        from_attributes = True
