# Python
from datetime import datetime
from enum import Enum
from typing import List, Optional
# Beanie
from beanie import Document, Indexed
# Pydantic
from pydantic import BaseModel, Field


class RefundState(str, Enum):
    PENDIENTE = "pendiente"
    APROBADO = "aprobado"
    RECHAZADO = "rechazado"
    PROCESADO = "procesado"
    COMPLETADO = "completado"


class RefundProduct(BaseModel):
    """
    Producto incluido en la devolución
    """
    codigo_venta_productos: str = Field(..., description="Código del producto en la venta")
    cantidad: int = Field(..., gt=0, description="Cantidad a devolver")
    precio_unitario: float = Field(..., gt=0, description="Precio unitario del producto")
    subtotal: float = Field(..., gt=0, description="Subtotal de la devolución del producto")
    motivo: Optional[str] = Field(None, max_length=200, description="Motivo específico de devolución del producto")


class Refund(Document):
    """
    Modelo de dominio para devoluciones usando Beanie/MongoDB
    """
    # Campos principales
    codigo_devolucion: Indexed(str) = Field(..., description="Código único de la devolución")
    codigo_venta: Indexed(str) = Field(..., description="Código de la venta asociada")
    
    # Información de la devolución
    fecha_devolucion: datetime = Field(default_factory=datetime.now, description="Fecha de la devolución")
    total: float = Field(..., gt=0, description="Total de la devolución")
    estado: RefundState = Field(default=RefundState.PENDIENTE, description="Estado de la devolución")
    
    # Productos devueltos
    devolucion_productos: List[RefundProduct] = Field(default_factory=list, description="Lista de productos devueltos")
    
    # Información adicional
    motivo_general: Optional[str] = Field(None, max_length=500, description="Motivo general de la devolución")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones adicionales")
    
    # Campos de auditoría
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.now, description="Fecha de última actualización")
    created_by: Optional[str] = Field(None, description="Usuario que creó el registro")
    updated_by: Optional[str] = Field(None, description="Usuario que actualizó el registro")
    
    class Settings:
        name = "refunds"
        indexes = [
            "codigo_devolucion",
            "codigo_venta",
            "estado",
            "fecha_devolucion",
            [("codigo_venta", 1), ("estado", 1)],
            [("fecha_devolucion", -1), ("estado", 1)],
            "created_at",
            "updated_at"
        ]

    def __str__(self):
        return f"Refund(codigo_devolucion={self.codigo_devolucion}, total={self.total}, estado={self.estado})"

    def __repr__(self):
        return self.__str__()