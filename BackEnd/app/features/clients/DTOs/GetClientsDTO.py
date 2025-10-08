# Pydantic
from pydantic import BaseModel


class GetClientsDTO(BaseModel):
    id_cliente: int
    documento: str
    nombre: str
    correo: str
    telefono: str
    estado: bool
