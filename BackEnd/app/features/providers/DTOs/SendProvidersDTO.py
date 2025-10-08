# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
# Shared
from app.shared.enums.EnumDocumentType import DocumentType


class SendProvidersDTO(BaseModel):
    tipo_persona: str
    razon_social: str
    tipo_documento: DocumentType
    documento: str
    contacto: Optional[str] = None
    correo: str
    telefono: str
    pais: str
    departamento: str
    ciudad: str
    direccion: str
    estado: Optional[bool] = True
