# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class SendUsersDTO(BaseModel):
    username: str
    correo: str
    clave: str
    estado: Optional[bool] = True
    id_rol: int
