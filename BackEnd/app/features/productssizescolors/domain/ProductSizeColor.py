# Beanie
from beanie import Document, PydanticObjectId
# Pydantic
from pydantic import Field
# Python
from datetime import datetime
from typing import Optional


class ProductSizeColor(Document):
    """Modelo de dominio para la relación producto-talla-color"""
    product_id: PydanticObjectId = Field(..., description="ID del producto")
    size_id: PydanticObjectId = Field(..., description="ID de la talla")
    color_id: PydanticObjectId = Field(..., description="ID del color")
    stock: int = Field(default=0, ge=0, description="Stock disponible")
    price: float = Field(..., gt=0, description="Precio del producto con esta combinación")
    state: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.now, description="Fecha de actualización")
    
    class Settings:
        name = "products_sizes_colors"
        indexes = [
            [("product_id", 1), ("size_id", 1), ("color_id", 1)],  # Índice compuesto único
            "product_id",
            "size_id", 
            "color_id"
        ]
    
    def __str__(self):
        return f"ProductSizeColor {self.product_id}-{self.size_id}-{self.color_id} (Stock: {self.stock})"