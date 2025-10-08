# Python
from datetime import datetime
from typing import List, Optional
# Pydantic
from pydantic import BaseModel, Field, ConfigDict
# Domain
from app.features.refunds.domain.Refund import RefundState


class RefundProductDTO(BaseModel):
    """
    DTO para producto en devolución
    """
    codigo_venta_productos: str = Field(..., description="Código del producto en la venta")
    cantidad: int = Field(..., gt=0, description="Cantidad a devolver")
    precio_unitario: float = Field(..., gt=0, description="Precio unitario del producto")
    subtotal: float = Field(..., gt=0, description="Subtotal de la devolución del producto")
    motivo: Optional[str] = Field(None, max_length=200, description="Motivo específico de devolución del producto")


class RefundCreateDTO(BaseModel):
    """
    DTO para crear una nueva devolución
    """
    codigo_venta: str = Field(..., description="Código de la venta asociada")
    devolucion_productos: List[RefundProductDTO] = Field(..., min_length=1, description="Lista de productos a devolver")
    motivo_general: Optional[str] = Field(None, max_length=500, description="Motivo general de la devolución")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones adicionales")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "codigo_venta": "VEN-2024-001",
                "devolucion_productos": [
                    {
                        "codigo_venta_productos": "VP-001",
                        "cantidad": 2,
                        "precio_unitario": 50000.0,
                        "subtotal": 100000.0,
                        "motivo": "Producto defectuoso"
                    }
                ],
                "motivo_general": "Cliente insatisfecho con la calidad",
                "observaciones": "Revisar proceso de calidad"
            }
        }
    )


class RefundUpdateDTO(BaseModel):
    """
    DTO para actualizar una devolución
    """
    estado: Optional[RefundState] = Field(None, description="Estado de la devolución")
    motivo_general: Optional[str] = Field(None, max_length=500, description="Motivo general de la devolución")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones adicionales")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "estado": "aprobado",
                "motivo_general": "Devolución aprobada por gerencia",
                "observaciones": "Proceder con reembolso"
            }
        }
    )


class RefundStateUpdateDTO(BaseModel):
    """
    DTO para actualizar solo el estado de una devolución
    """
    estado: RefundState = Field(..., description="Nuevo estado de la devolución")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones del cambio de estado")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "estado": "completado",
                "observaciones": "Devolución procesada exitosamente"
            }
        }
    )


class RefundProductResponseDTO(BaseModel):
    """
    DTO para respuesta de producto en devolución
    """
    codigo_venta_productos: str = Field(..., description="Código del producto en la venta")
    cantidad: int = Field(..., description="Cantidad devuelta")
    precio_unitario: float = Field(..., description="Precio unitario del producto")
    subtotal: float = Field(..., description="Subtotal de la devolución del producto")
    motivo: Optional[str] = Field(None, description="Motivo específico de devolución del producto")


class RefundResponseDTO(BaseModel):
    """
    DTO para respuesta de devolución
    """
    id: str = Field(..., description="ID único de la devolución")
    codigo_devolucion: str = Field(..., description="Código único de la devolución")
    codigo_venta: str = Field(..., description="Código de la venta asociada")
    fecha_devolucion: datetime = Field(..., description="Fecha de la devolución")
    total: float = Field(..., description="Total de la devolución")
    estado: RefundState = Field(..., description="Estado de la devolución")
    devolucion_productos: List[RefundProductResponseDTO] = Field(..., description="Lista de productos devueltos")
    motivo_general: Optional[str] = Field(None, description="Motivo general de la devolución")
    observaciones: Optional[str] = Field(None, description="Observaciones adicionales")
    created_at: datetime = Field(..., description="Fecha de creación")
    updated_at: datetime = Field(..., description="Fecha de última actualización")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "codigo_devolucion": "DEV-2024-001",
                "codigo_venta": "VEN-2024-001",
                "fecha_devolucion": "2024-01-15T10:30:00",
                "total": 100000.0,
                "estado": "aprobado",
                "devolucion_productos": [
                    {
                        "codigo_venta_productos": "VP-001",
                        "cantidad": 2,
                        "precio_unitario": 50000.0,
                        "subtotal": 100000.0,
                        "motivo": "Producto defectuoso"
                    }
                ],
                "motivo_general": "Cliente insatisfecho con la calidad",
                "observaciones": "Revisar proceso de calidad",
                "created_at": "2024-01-15T10:30:00",
                "updated_at": "2024-01-15T10:30:00"
            }
        }
    )


class RefundSummaryDTO(BaseModel):
    """
    DTO para resumen de devoluciones
    """
    codigo_venta: str = Field(..., description="Código de la venta")
    total_devoluciones: int = Field(..., description="Total de devoluciones")
    monto_total_devuelto: float = Field(..., description="Monto total devuelto")
    ultima_devolucion: Optional[datetime] = Field(None, description="Fecha de la última devolución")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "codigo_venta": "VEN-2024-001",
                "total_devoluciones": 1,
                "monto_total_devuelto": 100000.0,
                "ultima_devolucion": "2024-01-15T10:30:00"
            }
        }
    )