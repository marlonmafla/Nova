# Beanie
from beanie import Document, PydanticObjectId, Indexed
# Pydantic
from pydantic import Field, model_validator
# Python
from datetime import datetime
from typing import List, Optional
from enum import Enum
from decimal import Decimal


class SaleState(str, Enum):
    """Estados de una venta"""
    PENDIENTE = "Pendiente"
    PROCESO = "Proceso"
    REALIZADA = "Realizada"
    CANCELADA = "Cancelada"


class SaleType(str, Enum):
    """Tipos de venta"""
    VENTA = "Venta"
    PEDIDO = "Pedido"


class PaymentMethod(str, Enum):
    """Métodos de pago"""
    EFECTIVO = "Efectivo"
    TARJETA = "Tarjeta"
    TRANSFERENCIA = "Transferencia"
    CREDITO = "Credito"


class SaleProduct(Document):
    """Producto dentro de una venta"""
    sale_id: PydanticObjectId = Field(..., description="ID de la venta")
    product_id: PydanticObjectId = Field(..., description="ID del producto")
    size_id: Optional[PydanticObjectId] = Field(None, description="ID de la talla")
    color_id: Optional[PydanticObjectId] = Field(None, description="ID del color")
    quantity: int = Field(..., gt=0, description="Cantidad del producto")
    unit_price: Decimal = Field(..., gt=0, description="Precio unitario")
    subtotal: Decimal = Field(..., gt=0, description="Subtotal del producto")
    discount: Decimal = Field(default=Decimal('0'), ge=0, description="Descuento aplicado")
    
    # Información adicional del producto al momento de la venta
    product_name: str = Field(..., description="Nombre del producto")
    product_reference: Optional[str] = Field(None, description="Referencia del producto")
    size_name: Optional[str] = Field(None, description="Nombre de la talla")
    color_name: Optional[str] = Field(None, description="Nombre del color")
    
    @model_validator(mode='before')
    def calculate_subtotal(cls, values):
        if isinstance(values, dict):
            quantity = values.get('quantity', 0)
            unit_price = values.get('unit_price', Decimal('0'))
            discount = values.get('discount', Decimal('0'))
            
            if quantity and unit_price:
                subtotal = (Decimal(str(unit_price)) * quantity) - Decimal(str(discount))
                values['subtotal'] = max(subtotal, Decimal('0'))
        return values
    
    class Settings:
        name = "sale_products"
        indexes = [
            [("sale_id", 1)],
            [("product_id", 1)]
        ]

    model_config = {
        "arbitrary_types_allowed": True,
        "json_encoders": {
            PydanticObjectId: str,
            Decimal: float,
            datetime: lambda v: v.isoformat()
        }
    }


class Sale(Document):
    """Modelo de dominio para ventas"""
    codigo_venta: Indexed(str, unique=True) = Field(..., description="Código único de la venta")
    client_id: PydanticObjectId = Field(..., description="ID del cliente")
    tipo_venta: SaleType = Field(default=SaleType.VENTA, description="Tipo de venta")
    fecha_venta: datetime = Field(default_factory=datetime.now, description="Fecha de la venta")
    estado: SaleState = Field(default=SaleState.PENDIENTE, description="Estado de la venta")
    
    # Información financiera
    subtotal: Decimal = Field(..., gt=0, description="Subtotal de la venta")
    descuento_total: Decimal = Field(default=Decimal('0'), ge=0, description="Descuento total aplicado")
    impuestos: Decimal = Field(default=Decimal('0'), ge=0, description="Impuestos aplicados")
    total: Decimal = Field(..., gt=0, description="Total de la venta")
    
    # Información de pago
    metodo_pago: PaymentMethod = Field(default=PaymentMethod.EFECTIVO, description="Método de pago")
    monto_pagado: Decimal = Field(default=Decimal('0'), ge=0, description="Monto pagado")
    cambio: Decimal = Field(default=Decimal('0'), ge=0, description="Cambio entregado")
    
    # Información adicional
    observaciones: Optional[str] = Field(None, description="Observaciones de la venta")
    direccion_entrega: Optional[str] = Field(None, description="Dirección de entrega")
    telefono_contacto: Optional[str] = Field(None, description="Teléfono de contacto")
    
    # Información del cliente al momento de la venta
    client_name: Optional[str] = Field(None, description="Nombre del cliente")
    client_email: Optional[str] = Field(None, description="Email del cliente")
    client_phone: Optional[str] = Field(None, description="Teléfono del cliente")
    
    # Fechas importantes
    fecha_entrega_estimada: Optional[datetime] = Field(None, description="Fecha estimada de entrega")
    fecha_entrega_real: Optional[datetime] = Field(None, description="Fecha real de entrega")
    
    # Campos de auditoría
    state: bool = Field(default=True, description="Estado activo/inactivo")
    created_at: datetime = Field(default_factory=datetime.now, description="Fecha de creación")
    updated_at: datetime = Field(default_factory=datetime.now, description="Fecha de actualización")
    created_by: Optional[PydanticObjectId] = Field(None, description="Usuario que creó la venta")
    updated_by: Optional[PydanticObjectId] = Field(None, description="Usuario que actualizó la venta")
    
    @model_validator(mode='before')
    def calculate_totals(cls, values):
        if isinstance(values, dict):
            subtotal = values.get('subtotal', Decimal('0'))
            descuento_total = values.get('descuento_total', Decimal('0'))
            impuestos = values.get('impuestos', Decimal('0'))
            
            if subtotal:
                total = Decimal(str(subtotal)) - Decimal(str(descuento_total)) + Decimal(str(impuestos))
                values['total'] = max(total, Decimal('0'))
        return values
    
    class Settings:
        name = "sales"
        indexes = [
            [("client_id", 1)],
            [("tipo_venta", 1)],
            [("estado", 1)],
            [("fecha_venta", -1)],
            [("created_at", -1)],
            [("metodo_pago", 1)],
            [("created_by", 1)]
        ]

    model_config = {
        "arbitrary_types_allowed": True,
        "json_encoders": {
            PydanticObjectId: str,
            Decimal: float,
            datetime: lambda v: v.isoformat()
        }
    }