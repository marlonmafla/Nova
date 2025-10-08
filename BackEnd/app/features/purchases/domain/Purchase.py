# Beanie
from beanie import Document, PydanticObjectId
# Pydantic
from pydantic import Field
# Python
from datetime import datetime
from typing import Optional, List
from enum import Enum


class PurchaseState(str, Enum):
    """Estados de una compra"""
    PENDING = "pending"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class PurchaseProduct(Document):
    """Producto dentro de una compra"""
    product_id: PydanticObjectId = Field(..., description="ID del producto")
    quantity: int = Field(..., gt=0, description="Cantidad del producto")
    unit_price: float = Field(..., gt=0, description="Precio unitario")
    subtotal: float = Field(..., gt=0, description="Subtotal del producto")
    
    class Settings:
        name = "purchase_products"


class Purchase(Document):
    """Modelo de dominio para compras"""
    codigo_compra: str = Field(..., description="Código único de la compra")
    provider_id: PydanticObjectId = Field(..., description="ID del proveedor")
    fecha_compra: datetime = Field(default_factory=datetime.now, description="Fecha de la compra")
    estado: PurchaseState = Field(default=PurchaseState.PENDING, description="Estado de la compra")
    total: float = Field(..., gt=0, description="Total de la compra")
    products: List[PurchaseProduct] = Field(default=[], description="Productos de la compra")
    state: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.now, description="Fecha de actualización")
    
    class Settings:
        name = "purchases"
    
    def __str__(self):
        return f"Purchase {self.codigo_compra} - {self.total}"