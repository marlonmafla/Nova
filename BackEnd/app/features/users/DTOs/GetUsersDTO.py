# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class GetUsersDTO(BaseModel):
    id_usuario: int
    username: str
    correo: str
    estado: bool
    rol: str

