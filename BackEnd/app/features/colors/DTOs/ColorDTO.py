# Pydantic
from pydantic import BaseModel, Field, validator
# Python
from typing import Optional
import re


class ColorCreateDTO(BaseModel):
    """DTO para crear un nuevo color"""
    name: str = Field(..., min_length=1, max_length=50, description="Nombre del color")
    hex_code: str = Field(..., description="Código hexadecimal del color")
    description: Optional[str] = Field(None, max_length=500, description="Descripción del color")
    
    @validator('hex_code')
    def validate_hex_code(cls, v):
        if not re.match(r'^#[0-9A-Fa-f]{6}$', v):
            raise ValueError('El código hexadecimal debe tener el formato #RRGGBB')
        return v
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "Rojo",
                "hex_code": "#FF0000",
                "description": "Color rojo vibrante"
            }
        }


class ColorUpdateDTO(BaseModel):
    """DTO para actualizar un color existente"""
    name: Optional[str] = Field(None, min_length=1, max_length=50, description="Nombre del color")
    hex_code: Optional[str] = Field(None, description="Código hexadecimal del color")
    description: Optional[str] = Field(None, max_length=500, description="Descripción del color")
    
    @validator('hex_code')
    def validate_hex_code(cls, v):
        if v is not None and not re.match(r'^#[0-9A-Fa-f]{6}$', v):
            raise ValueError('El código hexadecimal debe tener el formato #RRGGBB')
        return v
    
    class Config:
        json_schema_extra = {
            "example": {
                "name": "Azul",
                "hex_code": "#0000FF",
                "description": "Color azul intenso"
            }
        }


class ColorResponseDTO(BaseModel):
    """DTO para respuesta de color"""
    id: str = Field(..., description="ID del color")
    name: str = Field(..., description="Nombre del color")
    hex_code: str = Field(..., description="Código hexadecimal del color")
    description: Optional[str] = Field(None, description="Descripción del color")
    state: bool = Field(..., description="Estado activo/inactivo")
    
    class Config:
        json_schema_extra = {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "name": "Rojo",
                "hex_code": "#FF0000",
                "description": "Color rojo vibrante",
                "state": True
            }
        }