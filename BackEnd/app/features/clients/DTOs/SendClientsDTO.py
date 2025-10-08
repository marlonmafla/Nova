# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal


class SendClientsDTO(BaseModel):
    tipo_documento: str
    documento: str
    nombre: str
    apellido: str
    telefono: str
    correo: str
    avatar: str
    saldo: decimal.Decimal
    estado: bool

