# Pydantic
from pydantic import BaseModel
# Python
from typing import List
import datetime
# Purchases
from app.features.roles.domain.RolesPermissionsModel import RolesPermissionsModel


class RolesModel(BaseModel):
    id_rol: int
    nombre: str
    descripcion: str
    estado: bool
    createat: datetime.datetime
    updateat: datetime.datetime
    roles_permisos: List['RolesPermissionsModel']

    class Config:
        from_attributes = True
