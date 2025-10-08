# Pydantic
from pydantic import BaseModel
# Python
from typing import List, Optional
import datetime
import decimal


class GetRolesDTO(BaseModel):
    nombre: str
    estado: bool
    createat: datetime.datetime
    updateat: datetime.datetime



