# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal
import datetime


class RolesPermissionsModel(BaseModel):
    id_rol_permisos: int
    id_rol: int
    id_permiso: int
    

    class Config:
        from_attributes = True
