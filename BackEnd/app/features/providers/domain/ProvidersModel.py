# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional


class ProvidersModel(BaseModel):
    id_proveedor: int
    tipo_persona: str
    razon_social: str
    tipo_documento:str
    documento: str
    contacto: Optional[str]
    correo: str
    telefono: str
    pais: str
    departamento: str
    ciudad: str
    direccion: str
    estado: bool

    class Config:
        from_attributes = True
