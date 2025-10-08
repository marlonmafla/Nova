# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class AddPurchasePTCListDTO(BaseModel):
    codigo_talla: int
    codigo_color: int
    cantidad: int
