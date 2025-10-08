# Pydantic
from pydantic import BaseModel


class BrandsModel(BaseModel):
    codigo_marcas: int
    nombre: str

    class Config:
        from_attributes = True
