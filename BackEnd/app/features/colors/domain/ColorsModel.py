# Pydantic
from pydantic import BaseModel


class ColorsModel(BaseModel):
    codigo_color: int
    codigo_hexadecimal: str
    nombre: str

    class Config:
        from_attributes = True
