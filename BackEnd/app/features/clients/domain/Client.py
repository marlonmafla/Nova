# Beanie
from beanie import Document
# Pydantic
from pydantic import Field
# Python
from typing import Optional
from datetime import datetime
import decimal


class Client(Document):
    """Modelo de dominio para Cliente usando Beanie/MongoDB"""
    
    tipo_documento: str = Field(..., description="Tipo de documento del cliente")
    documento: str = Field(..., description="Número de documento del cliente")
    nombre: str = Field(..., description="Nombre del cliente")
    apellido: str = Field(..., description="Apellido del cliente")
    telefono: str = Field(..., description="Teléfono del cliente")
    correo: str = Field(..., description="Correo electrónico del cliente")
    avatar: str = Field(default="", description="URL del avatar del cliente")
    saldo: decimal.Decimal = Field(default=decimal.Decimal("0.00"), description="Saldo del cliente")
    state: bool = Field(default=True, description="Estado activo/inactivo del cliente")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.now, description="Fecha de última actualización")

    class Settings:
        name = "clients"
        indexes = [
            "documento",
            "correo",
            "state"
        ]

    class Config:
        json_encoders = {
            decimal.Decimal: str
        }
        from_attributes = True