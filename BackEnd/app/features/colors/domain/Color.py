# Beanie
from beanie import Document
# Python
from typing import Optional
from datetime import datetime
# Pydantic
from pydantic import Field


class Color(Document):
    """Modelo de dominio para Colores usando MongoDB/Beanie"""
    
    name: str = Field(..., description="Nombre del color")
    hex_code: Optional[str] = Field(None, description="Código hexadecimal del color (#FFFFFF)")
    description: Optional[str] = Field(None, description="Descripción del color")
    state: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: Optional[datetime] = Field(None, description="Fecha de actualización")
    
    class Settings:
        name = "colors"  # Nombre de la colección en MongoDB
        
    class Config:
        json_schema_extra = {
            "example": {
                "name": "Rojo",
                "hex_code": "#FF0000",
                "description": "Color rojo vibrante",
                "state": True
            }
        }