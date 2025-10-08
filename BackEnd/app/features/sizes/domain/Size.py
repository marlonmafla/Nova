# Beanie
from beanie import Document
# Python
from typing import Optional
from datetime import datetime
# Pydantic
from pydantic import Field


class Size(Document):
    """Modelo de dominio para Tallas usando MongoDB/Beanie"""
    
    name: str = Field(..., description="Nombre de la talla (S, M, L, XL, etc.)")
    description: Optional[str] = Field(None, description="Descripción de la talla")
    state: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: Optional[datetime] = Field(None, description="Fecha de actualización")
    
    class Settings:
        name = "sizes"  # Nombre de la colección en MongoDB
        
    class Config:
        json_schema_extra = {
            "example": {
                "name": "M",
                "description": "Talla mediana",
                "state": True
            }
        }