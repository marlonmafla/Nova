# Python
from datetime import datetime
from typing import Optional
# Pydantic
from pydantic import BaseModel, Field, ConfigDict
# Domain
from app.features.payments.domain.Payment import PaymentState, PaymentMethod


class PaymentCreateDTO(BaseModel):
    """
    DTO para crear un nuevo pago
    """
    sale_id: str = Field(..., description="ID de la venta asociada")
    codigo_venta: str = Field(..., description="Código de la venta asociada")
    monto: float = Field(..., gt=0, description="Monto del pago")
    metodo_pago: PaymentMethod = Field(default=PaymentMethod.EFECTIVO, description="Método de pago")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones del pago")
    referencia_transaccion: Optional[str] = Field(None, description="Referencia de la transacción")
    comprobante_url: Optional[str] = Field(None, description="URL del comprobante de pago")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "sale_id": "507f1f77bcf86cd799439011",
                "codigo_venta": "VEN-2024-001",
                "monto": 150000.0,
                "metodo_pago": "efectivo",
                "observaciones": "Pago inicial de la venta",
                "referencia_transaccion": None,
                "comprobante_url": None
            }
        }
    )


class PaymentUpdateDTO(BaseModel):
    """
    DTO para actualizar un pago existente
    """
    monto: Optional[float] = Field(None, gt=0, description="Monto del pago")
    metodo_pago: Optional[PaymentMethod] = Field(None, description="Método de pago")
    estado: Optional[PaymentState] = Field(None, description="Estado del pago")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones del pago")
    referencia_transaccion: Optional[str] = Field(None, description="Referencia de la transacción")
    comprobante_url: Optional[str] = Field(None, description="URL del comprobante de pago")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "monto": 200000.0,
                "metodo_pago": "tarjeta_credito",
                "estado": "completado",
                "observaciones": "Pago completado con tarjeta",
                "referencia_transaccion": "TXN-123456789",
                "comprobante_url": "https://example.com/comprobante.pdf"
            }
        }
    )


class PaymentStateUpdateDTO(BaseModel):
    """
    DTO para actualizar solo el estado de un pago
    """
    estado: PaymentState = Field(..., description="Nuevo estado del pago")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones del cambio de estado")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "estado": "completado",
                "observaciones": "Pago verificado y completado"
            }
        }
    )


class PaymentResponseDTO(BaseModel):
    """
    DTO para respuesta de pago
    """
    id: str = Field(..., description="ID único del pago")
    codigo_abono: str = Field(..., description="Código único del abono/pago")
    sale_id: str = Field(..., description="ID de la venta asociada")
    codigo_venta: str = Field(..., description="Código de la venta asociada")
    monto: float = Field(..., description="Monto del pago")
    metodo_pago: PaymentMethod = Field(..., description="Método de pago")
    fecha_abono: datetime = Field(..., description="Fecha del abono")
    estado: PaymentState = Field(..., description="Estado del pago")
    observaciones: Optional[str] = Field(None, description="Observaciones del pago")
    referencia_transaccion: Optional[str] = Field(None, description="Referencia de la transacción")
    comprobante_url: Optional[str] = Field(None, description="URL del comprobante de pago")
    created_at: datetime = Field(..., description="Fecha de creación")
    updated_at: datetime = Field(..., description="Fecha de última actualización")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "codigo_abono": "PAY-2024-001",
                "sale_id": "507f1f77bcf86cd799439012",
                "codigo_venta": "VEN-2024-001",
                "monto": 150000.0,
                "metodo_pago": "efectivo",
                "fecha_abono": "2024-01-15T10:30:00",
                "estado": "completado",
                "observaciones": "Pago inicial de la venta",
                "referencia_transaccion": None,
                "comprobante_url": None,
                "created_at": "2024-01-15T10:30:00",
                "updated_at": "2024-01-15T10:30:00"
            }
        }
    )


class PaymentSummaryDTO(BaseModel):
    """
    DTO para resumen de pagos de una venta
    """
    codigo_venta: str = Field(..., description="Código de la venta")
    total_pagos: int = Field(..., description="Número total de pagos")
    monto_total_pagado: float = Field(..., description="Monto total pagado")
    monto_pendiente: float = Field(..., description="Monto pendiente por pagar")
    ultimo_pago: Optional[datetime] = Field(None, description="Fecha del último pago")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "codigo_venta": "VEN-2024-001",
                "total_pagos": 2,
                "monto_total_pagado": 300000.0,
                "monto_pendiente": 50000.0,
                "ultimo_pago": "2024-01-15T14:30:00"
            }
        }
    )