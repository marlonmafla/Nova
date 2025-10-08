# Pydantic
from pydantic import BaseModel, Field, EmailStr
# Python
from typing import Optional


class ProviderCreateDTO(BaseModel):
    """DTO para crear un nuevo proveedor"""
    razon_social: str = Field(..., min_length=1, max_length=200, description="Razón social del proveedor")
    documento: str = Field(..., min_length=5, max_length=20, description="Documento de identificación")
    correo: EmailStr = Field(..., description="Correo electrónico del proveedor")
    telefono: str = Field(..., min_length=7, max_length=15, description="Teléfono del proveedor")
    direccion: Optional[str] = Field(None, max_length=300, description="Dirección del proveedor")
    
    class Config:
        json_schema_extra = {
            "example": {
                "razon_social": "Distribuidora ABC S.A.S",
                "documento": "900123456",
                "correo": "contacto@distribuidoraabc.com",
                "telefono": "3001234567",
                "direccion": "Calle 123 #45-67, Bogotá"
            }
        }


class ProviderUpdateDTO(BaseModel):
    """DTO para actualizar un proveedor existente"""
    razon_social: Optional[str] = Field(None, min_length=1, max_length=200, description="Razón social del proveedor")
    documento: Optional[str] = Field(None, min_length=5, max_length=20, description="Documento de identificación")
    correo: Optional[EmailStr] = Field(None, description="Correo electrónico del proveedor")
    telefono: Optional[str] = Field(None, min_length=7, max_length=15, description="Teléfono del proveedor")
    direccion: Optional[str] = Field(None, max_length=300, description="Dirección del proveedor")
    
    class Config:
        json_schema_extra = {
            "example": {
                "razon_social": "Distribuidora ABC S.A.S Actualizada",
                "telefono": "3009876543",
                "direccion": "Nueva dirección actualizada"
            }
        }


class ProviderResponseDTO(BaseModel):
    """DTO para respuesta de proveedor"""
    id: str = Field(..., description="ID del proveedor")
    razon_social: str = Field(..., description="Razón social del proveedor")
    documento: str = Field(..., description="Documento de identificación")
    correo: str = Field(..., description="Correo electrónico del proveedor")
    telefono: str = Field(..., description="Teléfono del proveedor")
    direccion: Optional[str] = Field(None, description="Dirección del proveedor")
    state: bool = Field(..., description="Estado activo/inactivo")
    
    class Config:
        json_schema_extra = {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "razon_social": "Distribuidora ABC S.A.S",
                "documento": "900123456",
                "correo": "contacto@distribuidoraabc.com",
                "telefono": "3001234567",
                "direccion": "Calle 123 #45-67, Bogotá",
                "state": True
            }
        }