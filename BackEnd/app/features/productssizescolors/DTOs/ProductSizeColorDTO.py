# Pydantic
from pydantic import BaseModel, Field
# Python
from datetime import datetime
from typing import Optional


class ProductSizeColorCreateDTO(BaseModel):
    """DTO para crear una combinación producto-talla-color"""
    product_id: str = Field(..., description="ID del producto")
    size_id: str = Field(..., description="ID de la talla")
    color_id: str = Field(..., description="ID del color")
    stock: int = Field(default=0, ge=0, description="Stock inicial")
    price: float = Field(..., gt=0, description="Precio del producto con esta combinación")
    
    class Config:
        json_schema_extra = {
            "example": {
                "product_id": "507f1f77bcf86cd799439011",
                "size_id": "507f1f77bcf86cd799439012",
                "color_id": "507f1f77bcf86cd799439013",
                "stock": 50,
                "price": 29.99
            }
        }


class ProductSizeColorUpdateDTO(BaseModel):
    """DTO para actualizar una combinación producto-talla-color"""
    stock: Optional[int] = Field(None, ge=0, description="Stock disponible")
    price: Optional[float] = Field(None, gt=0, description="Precio del producto")
    
    class Config:
        json_schema_extra = {
            "example": {
                "stock": 75,
                "price": 27.99
            }
        }


class ProductSizeColorStockUpdateDTO(BaseModel):
    """DTO para actualizar solo el stock"""
    stock_change: int = Field(..., description="Cambio en el stock (positivo para agregar, negativo para quitar)")
    
    class Config:
        json_schema_extra = {
            "example": {
                "stock_change": 10
            }
        }


class ProductSizeColorResponseDTO(BaseModel):
    """DTO de respuesta para combinaciones producto-talla-color"""
    id: str = Field(..., description="ID de la combinación")
    product_id: str = Field(..., description="ID del producto")
    size_id: str = Field(..., description="ID de la talla")
    color_id: str = Field(..., description="ID del color")
    stock: int = Field(..., description="Stock disponible")
    price: float = Field(..., description="Precio del producto")
    state: bool = Field(..., description="Estado activo/inactivo")
    
    class Config:
        json_schema_extra = {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "product_id": "507f1f77bcf86cd799439012",
                "size_id": "507f1f77bcf86cd799439013",
                "color_id": "507f1f77bcf86cd799439014",
                "stock": 50,
                "price": 29.99,
                "state": True
            }
        }