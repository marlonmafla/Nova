# Pydantic
from pydantic import BaseModel, Field
# Python
from typing import Optional


class SizeCreateDTO(BaseModel):
    """DTO para crear una nueva talla"""
    name: str = Field(..., min_length=1, max_length=50, description="Nombre de la talla")
    description: Optional[str] = Field(None, max_length=500, description="Descripción de la talla")
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "M",
                "description": "Talla mediana"
            }
        }


class SizeUpdateDTO(BaseModel):
    """DTO para actualizar una talla existente"""
    name: Optional[str] = Field(None, min_length=1, max_length=50, description="Nombre de la talla")
    description: Optional[str] = Field(None, max_length=500, description="Descripción de la talla")
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "L",
                "description": "Talla grande"
            }
        }


class SizeResponseDTO(BaseModel):
    """DTO para respuesta de talla"""
    id: str = Field(..., description="ID de la talla")
    name: str = Field(..., description="Nombre de la talla")
    description: Optional[str] = Field(None, description="Descripción de la talla")
    state: bool = Field(..., description="Estado activo/inactivo")
    
    class Config:
        json_schema_extra = {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "name": "M",
                "description": "Talla mediana",
                "state": True
            }
        }