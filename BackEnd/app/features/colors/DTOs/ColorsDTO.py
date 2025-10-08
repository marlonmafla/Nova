# Pydantic
from pydantic import BaseModel


class ColorsDTO(BaseModel):
    codigo_hexadecimal: str
    nombre: str
