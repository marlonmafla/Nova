# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class RolesPermissionsDTO(BaseModel):
    id_rol: int
    id_permiso: int
