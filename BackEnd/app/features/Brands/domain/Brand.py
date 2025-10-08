# Beanie
from beanie import Document
# Python
from typing import Optional
from datetime import datetime
# Pydantic
from pydantic import Field


class Brand(Document):
    """Modelo de dominio para Marcas usando MongoDB/Beanie"""

    codigo_marcas: int = Field(..., description="Código interno de la marca")
    nombre: str = Field(..., description="Nombre de la marca")
    estado: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: Optional[datetime] = Field(None, description="Fecha de actualización")

    class Settings:
        name = "brands"  # Nombre de la colección en MongoDB

    class Config:
        json_schema_extra = {
            "example": {
                "codigo_marcas": 1,
                "nombre": "Nike",
                "estado": True
            }
        }