# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class UsersModel(BaseModel):
    id_usuario: int
    username: str
    correo: str
    estado: bool
    rol: str

    class Config:
        from_attributes = True
