# Beanie
from beanie import Document, PydanticObjectId
# Pydantic
from pydantic import Field, EmailStr
# Python
from typing import Optional
from datetime import datetime


class Provider(Document):
    """Modelo de dominio para Proveedores usando MongoDB/Beanie"""
    
    # Campos principales
    razon_social: str = Field(..., min_length=1, max_length=200, description="Razón social del proveedor")
    documento: str = Field(..., min_length=5, max_length=20, description="Documento de identificación")
    correo: EmailStr = Field(..., description="Correo electrónico del proveedor")
    telefono: str = Field(..., min_length=7, max_length=15, description="Teléfono del proveedor")
    direccion: Optional[str] = Field(None, max_length=300, description="Dirección del proveedor")
    
    # Campos de control
    state: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.utcnow, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.utcnow, description="Fecha de actualización")
    
    class Settings:
        name = "providers"  # Nombre de la colección en MongoDB
        
    class Config:
        json_schema_extra = {
            "example": {
                "razon_social": "Distribuidora ABC S.A.S",
                "documento": "900123456",
                "correo": "contacto@distribuidoraabc.com",
                "telefono": "3001234567",
                "direccion": "Calle 123 #45-67, Bogotá",
                "state": True
            }
        }