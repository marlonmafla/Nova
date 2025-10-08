from beanie import Document
from pydantic import Field, ConfigDict, field_validator
from typing import Optional, List
from decimal import Decimal
from bson import ObjectId, Decimal128
from datetime import datetime


class Product(Document):
    codigo_producto: Optional[str] = None
    referencia: Optional[str] = Field(None, max_length=40)
    nombre: str = Field(..., max_length=100)
    descripcion: Optional[str] = Field(None, max_length=500)
    precio_unitario: Decimal = Field(...)
    
    @field_validator('precio_unitario', mode='before')
    @classmethod
    def validate_precio_unitario(cls, v):
        if isinstance(v, Decimal128):
            return Decimal(str(v))
        return v
    margen_detail: int = Field(default=20)
    margen_mayorista: int = Field(default=14)
    # 'detalle' (retail) o 'mayorista' (wholesale)
    tipo_venta: str = Field(default='detalle')
    stock_minimo: int = Field(default=0)
    stock_actual: int = Field(default=0)
    estado: bool = Field(default=True)
    
    # Referencias a otras entidades
    codigo_categoria: Optional[ObjectId] = None
    codigo_marca: Optional[ObjectId] = None
    
    # Listas de tallas y colores disponibles
    tallas_disponibles: List[ObjectId] = Field(default_factory=list)
    colores_disponibles: List[ObjectId] = Field(default_factory=list)
    
    # Metadatos
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = None
    
    # Imágenes del producto
    imagenes: List[str] = Field(default_factory=list)
    imagen_principal: Optional[str] = None
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={
            ObjectId: str,
            Decimal: float,
            datetime: str
        }
    )
    
    class Settings:
        name = "productos"