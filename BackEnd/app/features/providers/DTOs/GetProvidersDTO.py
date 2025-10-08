# Pydantic
from pydantic import BaseModel


class GetProvidersDTO(BaseModel):
    id_proveedor: int
    razon_social: str
    documento: str
    correo: str
    telefono: str
    estado: bool
