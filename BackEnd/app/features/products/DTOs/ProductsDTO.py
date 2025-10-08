# Pydantic
from pydantic import BaseModel, ConfigDict
# Python
import decimal
from typing import Optional, List
from bson import ObjectId


class ProductsDTO(BaseModel):
    nombre: str
    descripcion: Optional[str] = None
    referencia: Optional[str] = None
    precio_unitario: decimal.Decimal
    margen_detail: Optional[int] = 20
    margen_mayorista: Optional[int] = 14
    # Tipo de venta: 'detalle' (retail) o 'mayorista' (wholesale)
    tipo_venta: Optional[str] = 'detalle'
    stock_minimo: Optional[int] = 0
    stock_actual: Optional[int] = 0
    estado: Optional[bool] = True
    codigo_categoria: Optional[ObjectId] = None
    codigo_marca: Optional[ObjectId] = None
    tallas_disponibles: Optional[List[ObjectId]] = []
    colores_disponibles: Optional[List[ObjectId]] = []
    imagenes: Optional[List[str]] = []
    imagen_principal: Optional[str] = None
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={
            ObjectId: str,
            decimal.Decimal: float
        }
    )


class ProductCreateDTO(BaseModel):
    """DTO para crear un nuevo producto"""
    nombre: str
    descripcion: Optional[str] = None
    referencia: Optional[str] = None
    precio_unitario: decimal.Decimal
    margen_detail: int = 20
    margen_mayorista: int = 14
    tipo_venta: Optional[str] = 'detalle'
    stock_minimo: int = 0
    stock_actual: int = 0
    codigo_categoria: ObjectId
    codigo_marca: ObjectId
    tallas_disponibles: List[ObjectId] = []
    colores_disponibles: List[ObjectId] = []
    imagenes: List[str] = []
    imagen_principal: Optional[str] = None
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={
            ObjectId: str,
            decimal.Decimal: float
        }
    )


class ProductUpdateDTO(BaseModel):
    """DTO para actualizar un producto existente"""
    nombre: Optional[str] = None
    descripcion: Optional[str] = None
    referencia: Optional[str] = None
    precio_unitario: Optional[decimal.Decimal] = None
    margen_detail: Optional[int] = None
    margen_mayorista: Optional[int] = None
    tipo_venta: Optional[str] = None
    stock_minimo: Optional[int] = None
    stock_actual: Optional[int] = None
    estado: Optional[bool] = None
    codigo_categoria: Optional[ObjectId] = None
    codigo_marca: Optional[ObjectId] = None
    tallas_disponibles: Optional[List[ObjectId]] = None
    colores_disponibles: Optional[List[ObjectId]] = None
    imagenes: Optional[List[str]] = None
    imagen_principal: Optional[str] = None
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={
            ObjectId: str,
            decimal.Decimal: float
        }
    )


class ProductResponseDTO(BaseModel):
    """DTO para respuestas de productos con información completa"""
    id: str
    codigo_producto: Optional[str] = None
    nombre: str
    descripcion: Optional[str] = None
    referencia: Optional[str] = None
    precio_unitario: decimal.Decimal
    margen_detail: int
    margen_mayorista: int
    tipo_venta: Optional[str] = 'detalle'
    stock_minimo: int
    stock_actual: int
    estado: bool
    codigo_categoria: Optional[str] = None
    codigo_marca: Optional[str] = None
    tallas_disponibles: List[str] = []
    colores_disponibles: List[str] = []
    imagenes: List[str] = []
    imagen_principal: Optional[str] = None
    created_at: str
    updated_at: Optional[str] = None
    
    # Información expandida (opcional)
    categoria_info: Optional[dict] = None
    marca_info: Optional[dict] = None
    tallas_info: Optional[List[dict]] = None
    colores_info: Optional[List[dict]] = None
    
class ProductStockUpdateDTO(BaseModel):
    """DTO para actualizar solo el stock de un producto"""
    stock_actual: int
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True
    )
