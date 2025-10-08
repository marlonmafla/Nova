# Pydantic
from pydantic import BaseModel, Field, validator
# Python
from datetime import datetime
from typing import Optional, List
from enum import Enum


class PurchaseState(str, Enum):
    """Estados de una compra"""
    PENDING = "pending"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class PurchaseProductDTO(BaseModel):
    """DTO para productos dentro de una compra"""
    product_id: str = Field(..., description="ID del producto")
    quantity: int = Field(..., gt=0, description="Cantidad del producto")
    unit_price: float = Field(..., gt=0, description="Precio unitario")
    
    class Config:
        json_schema_extra = {
            "example": {
                "product_id": "507f1f77bcf86cd799439011",
                "quantity": 10,
                "unit_price": 25.50
            }
        }


class PurchaseCreateDTO(BaseModel):
    """DTO para crear una compra"""
    codigo_compra: str = Field(..., min_length=1, max_length=50, description="Código único de la compra")
    provider_id: str = Field(..., description="ID del proveedor")
    products: List[PurchaseProductDTO] = Field(..., min_items=1, description="Lista de productos")
    
    class Config:
        json_schema_extra = {
            "example": {
                "codigo_compra": "COMP-2024-001",
                "provider_id": "507f1f77bcf86cd799439011",
                "products": [
                    {
                        "product_id": "507f1f77bcf86cd799439012",
                        "quantity": 10,
                        "unit_price": 25.50
                    }
                ]
            }
        }


class PurchaseUpdateDTO(BaseModel):
    """DTO para actualizar una compra"""
    codigo_compra: Optional[str] = Field(None, min_length=1, max_length=50, description="Código único de la compra")
    provider_id: Optional[str] = Field(None, description="ID del proveedor")
    estado: Optional[PurchaseState] = Field(None, description="Estado de la compra")
    products: Optional[List[PurchaseProductDTO]] = Field(None, description="Lista de productos")
    
    class Config:
        json_schema_extra = {
            "example": {
                "codigo_compra": "COMP-2024-001-UPD",
                "estado": "completed",
                "products": [
                    {
                        "product_id": "507f1f77bcf86cd799439012",
                        "quantity": 15,
                        "unit_price": 24.00
                    }
                ]
            }
        }


class PurchaseProductResponseDTO(BaseModel):
    """DTO de respuesta para productos de compra"""
    product_id: str = Field(..., description="ID del producto")
    quantity: int = Field(..., description="Cantidad del producto")
    unit_price: float = Field(..., description="Precio unitario")
    subtotal: float = Field(..., description="Subtotal del producto")
    
    class Config:
        json_schema_extra = {
            "example": {
                "product_id": "507f1f77bcf86cd799439012",
                "quantity": 10,
                "unit_price": 25.50,
                "subtotal": 255.00
            }
        }


class PurchaseResponseDTO(BaseModel):
    """DTO de respuesta para compras"""
    id: str = Field(..., description="ID de la compra")
    codigo_compra: str = Field(..., description="Código único de la compra")
    provider_id: str = Field(..., description="ID del proveedor")
    fecha_compra: datetime = Field(..., description="Fecha de la compra")
    estado: PurchaseState = Field(..., description="Estado de la compra")
    total: float = Field(..., description="Total de la compra")
    products: List[PurchaseProductResponseDTO] = Field(..., description="Productos de la compra")
    state: bool = Field(..., description="Estado activo/inactivo")
    
    class Config:
        json_schema_extra = {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "codigo_compra": "COMP-2024-001",
                "provider_id": "507f1f77bcf86cd799439013",
                "fecha_compra": "2024-01-15T10:30:00",
                "estado": "completed",
                "total": 255.00,
                "products": [
                    {
                        "product_id": "507f1f77bcf86cd799439012",
                        "quantity": 10,
                        "unit_price": 25.50,
                        "subtotal": 255.00
                    }
                ],
                "state": True
            }
        }