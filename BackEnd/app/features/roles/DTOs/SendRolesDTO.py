# Pydantic
from pydantic import BaseModel
# Python
from typing import List, Optional
import datetime
import decimal
# Roles
from app.features.roles.DTOs.RolesPermissionsDTO import RolesPermissionsDTO


class SendRolesDTO(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    estado: bool
    createat: Optional[datetime.datetime] = datetime.datetime.now()
    updateat: Optional[datetime.datetime] = datetime.datetime.now()
    roles_permisos: List['RolesPermissionsDTO']



