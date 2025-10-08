# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import decimal

class ClientsModel(BaseModel):
    id_cliente: int
    tipo_documento: str
    documento: int
    nombre: str
    apellido: str
    telefono: str
    correo: str
    avatar: str
    saldo: decimal.Decimal
    estado: bool

    class Config:
        from_attributes = True
