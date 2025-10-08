# Python
from datetime import datetime
from enum import Enum
from typing import Optional
# Beanie
from beanie import Document, Indexed
# Pydantic
from pydantic import Field


class PaymentState(str, Enum):
    PENDIENTE = "pendiente"
    COMPLETADO = "completado"
    CANCELADO = "cancelado"
    REEMBOLSADO = "reembolsado"


class PaymentMethod(str, Enum):
    EFECTIVO = "efectivo"
    TARJETA_CREDITO = "tarjeta_credito"
    TARJETA_DEBITO = "tarjeta_debito"
    TRANSFERENCIA = "transferencia"
    CHEQUE = "cheque"
    OTRO = "otro"


class Payment(Document):
    """
    Modelo de dominio para pagos usando Beanie/MongoDB
    """
    # Campos principales
    codigo_abono: Indexed(str) = Field(..., description="Código único del abono/pago")
    sale_id: Indexed(str) = Field(..., description="ID de la venta asociada")
    codigo_venta: Indexed(str) = Field(..., description="Código de la venta asociada")
    
    # Información del pago
    monto: float = Field(..., gt=0, description="Monto del pago")
    metodo_pago: PaymentMethod = Field(default=PaymentMethod.EFECTIVO, description="Método de pago utilizado")
    fecha_abono: datetime = Field(default_factory=datetime.now, description="Fecha del abono")
    
    # Estado y observaciones
    estado: PaymentState = Field(default=PaymentState.PENDIENTE, description="Estado del pago")
    observaciones: Optional[str] = Field(None, max_length=500, description="Observaciones del pago")
    
    # Información adicional
    referencia_transaccion: Optional[str] = Field(None, description="Referencia de la transacción (para pagos electrónicos)")
    comprobante_url: Optional[str] = Field(None, description="URL del comprobante de pago")
    
    # Campos de auditoría
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.now, description="Fecha de última actualización")
    created_by: Optional[str] = Field(None, description="Usuario que creó el registro")
    updated_by: Optional[str] = Field(None, description="Usuario que actualizó el registro")
    
    class Settings:
        name = "payments"
        indexes = [
            "codigo_abono",
            "sale_id",
            "codigo_venta",
            "estado",
            "fecha_abono",
            "metodo_pago",
            [("codigo_venta", 1), ("estado", 1)],
            [("sale_id", 1), ("estado", 1)],
            [("fecha_abono", -1), ("estado", 1)],
            "created_at",
            "updated_at"
        ]

    def __str__(self):
        return f"Payment(codigo_abono={self.codigo_abono}, monto={self.monto}, estado={self.estado})"

    def __repr__(self):
        return self.__str__()