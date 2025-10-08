# Pydantic
from pydantic import BaseModel, Field, model_validator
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


class SaleProductDTO(BaseModel):
    """DTO para productos dentro de una venta"""
    product_id: str = Field(..., description="ID del producto")
    size_id: Optional[str] = Field(None, description="ID de la talla")
    color_id: Optional[str] = Field(None, description="ID del color")
    quantity: int = Field(..., gt=0, description="Cantidad del producto")
    unit_price: float = Field(..., gt=0, description="Precio unitario")
    discount: float = Field(default=0.0, ge=0, description="Descuento aplicado")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "product_id": "507f1f77bcf86cd799439011",
                "size_id": "507f1f77bcf86cd799439012",
                "color_id": "507f1f77bcf86cd799439013",
                "quantity": 2,
                "unit_price": 29.99,
                "discount": 5.0
            }
        }
    }


class SaleCreateDTO(BaseModel):
    """DTO para crear una venta"""
    client_id: str = Field(..., description="ID del cliente")
    tipo_venta: SaleType = Field(default=SaleType.VENTA, description="Tipo de venta")
    products: List[SaleProductDTO] = Field(..., min_length=1, description="Productos de la venta")
    metodo_pago: PaymentMethod = Field(default=PaymentMethod.EFECTIVO, description="Método de pago")
    monto_pagado: float = Field(default=0.0, ge=0, description="Monto pagado")
    descuento_total: float = Field(default=0.0, ge=0, description="Descuento total aplicado")
    impuestos: float = Field(default=0.0, ge=0, description="Impuestos aplicados")
    observaciones: Optional[str] = Field(None, description="Observaciones de la venta")
    direccion_entrega: Optional[str] = Field(None, description="Dirección de entrega")
    telefono_contacto: Optional[str] = Field(None, description="Teléfono de contacto")
    fecha_entrega_estimada: Optional[datetime] = Field(None, description="Fecha estimada de entrega")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "client_id": "507f1f77bcf86cd799439011",
                "tipo_venta": "Venta",
                "products": [
                    {
                        "product_id": "507f1f77bcf86cd799439012",
                        "size_id": "507f1f77bcf86cd799439013",
                        "color_id": "507f1f77bcf86cd799439014",
                        "quantity": 2,
                        "unit_price": 29.99,
                        "discount": 5.0
                    }
                ],
                "metodo_pago": "Efectivo",
                "monto_pagado": 60.0,
                "descuento_total": 5.0,
                "impuestos": 0.0,
                "observaciones": "Entrega urgente",
                "direccion_entrega": "Calle 123 #45-67",
                "telefono_contacto": "3001234567"
            }
        }
    }


class SaleUpdateDTO(BaseModel):
    """DTO para actualizar una venta"""
    estado: Optional[SaleState] = Field(None, description="Estado de la venta")
    metodo_pago: Optional[PaymentMethod] = Field(None, description="Método de pago")
    monto_pagado: Optional[float] = Field(None, ge=0, description="Monto pagado")
    observaciones: Optional[str] = Field(None, description="Observaciones de la venta")
    direccion_entrega: Optional[str] = Field(None, description="Dirección de entrega")
    telefono_contacto: Optional[str] = Field(None, description="Teléfono de contacto")
    fecha_entrega_estimada: Optional[datetime] = Field(None, description="Fecha estimada de entrega")
    fecha_entrega_real: Optional[datetime] = Field(None, description="Fecha real de entrega")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "estado": "Realizada",
                "metodo_pago": "Tarjeta",
                "monto_pagado": 60.0,
                "observaciones": "Entregado correctamente",
                "fecha_entrega_real": "2024-01-16T14:30:00"
            }
        }
    }


class SaleProductResponseDTO(BaseModel):
    """DTO de respuesta para productos de venta"""
    id: str = Field(..., description="ID del producto de venta")
    product_id: str = Field(..., description="ID del producto")
    size_id: Optional[str] = Field(None, description="ID de la talla")
    color_id: Optional[str] = Field(None, description="ID del color")
    quantity: int = Field(..., description="Cantidad del producto")
    unit_price: float = Field(..., description="Precio unitario")
    subtotal: float = Field(..., description="Subtotal del producto")
    discount: float = Field(..., description="Descuento aplicado")
    
    # Información adicional del producto
    product_name: str = Field(..., description="Nombre del producto")
    product_reference: Optional[str] = Field(None, description="Referencia del producto")
    size_name: Optional[str] = Field(None, description="Nombre de la talla")
    color_name: Optional[str] = Field(None, description="Nombre del color")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "product_id": "507f1f77bcf86cd799439012",
                "size_id": "507f1f77bcf86cd799439013",
                "color_id": "507f1f77bcf86cd799439014",
                "quantity": 2,
                "unit_price": 29.99,
                "subtotal": 54.98,
                "discount": 5.0,
                "product_name": "Camiseta Básica",
                "product_reference": "CB-001",
                "size_name": "M",
                "color_name": "Azul"
            }
        }
    }


class SaleResponseDTO(BaseModel):
    """DTO de respuesta para ventas"""
    id: str = Field(..., description="ID de la venta")
    codigo_venta: str = Field(..., description="Código de la venta")
    client_id: str = Field(..., description="ID del cliente")
    tipo_venta: SaleType = Field(..., description="Tipo de venta")
    fecha_venta: datetime = Field(..., description="Fecha de la venta")
    estado: SaleState = Field(..., description="Estado de la venta")
    
    # Información financiera
    subtotal: float = Field(..., description="Subtotal de la venta")
    descuento_total: float = Field(..., description="Descuento total aplicado")
    impuestos: float = Field(..., description="Impuestos aplicados")
    total: float = Field(..., description="Total de la venta")
    
    # Información de pago
    metodo_pago: PaymentMethod = Field(..., description="Método de pago")
    monto_pagado: float = Field(..., description="Monto pagado")
    cambio: float = Field(..., description="Cambio entregado")
    
    # Información adicional
    observaciones: Optional[str] = Field(None, description="Observaciones de la venta")
    direccion_entrega: Optional[str] = Field(None, description="Dirección de entrega")
    telefono_contacto: Optional[str] = Field(None, description="Teléfono de contacto")
    
    # Información del cliente
    client_name: Optional[str] = Field(None, description="Nombre del cliente")
    client_email: Optional[str] = Field(None, description="Email del cliente")
    client_phone: Optional[str] = Field(None, description="Teléfono del cliente")
    
    # Fechas importantes
    fecha_entrega_estimada: Optional[datetime] = Field(None, description="Fecha estimada de entrega")
    fecha_entrega_real: Optional[datetime] = Field(None, description="Fecha real de entrega")
    
    # Campos de auditoría
    state: bool = Field(..., description="Estado activo/inactivo")
    created_at: datetime = Field(..., description="Fecha de creación")
    updated_at: datetime = Field(..., description="Fecha de actualización")
    
    model_config = {
        "json_schema_extra": {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "codigo_venta": "VTA-2024-001",
                "client_id": "507f1f77bcf86cd799439012",
                "tipo_venta": "Venta",
                "fecha_venta": "2024-01-15T10:30:00",
                "estado": "Realizada",
                "subtotal": 59.98,
                "descuento_total": 5.0,
                "impuestos": 0.0,
                "total": 54.98,
                "metodo_pago": "Efectivo",
                "monto_pagado": 60.0,
                "cambio": 5.02,
                "observaciones": "Entrega urgente",
                "direccion_entrega": "Calle 123 #45-67",
                "telefono_contacto": "3001234567",
                "client_name": "Juan Pérez",
                "client_email": "juan@email.com",
                "client_phone": "3001234567",
                "state": True,
                "created_at": "2024-01-15T10:30:00",
                "updated_at": "2024-01-15T10:30:00"
            }
        }
    }


class SaleDetailResponseDTO(BaseModel):
    """DTO de respuesta detallada para ventas con productos"""
    id: str = Field(..., description="ID de la venta")
    codigo_venta: str = Field(..., description="Código de la venta")
    client_id: str = Field(..., description="ID del cliente")
    tipo_venta: SaleType = Field(..., description="Tipo de venta")
    fecha_venta: datetime = Field(..., description="Fecha de la venta")
    estado: SaleState = Field(..., description="Estado de la venta")
    
    # Información financiera
    subtotal: float = Field(..., description="Subtotal de la venta")
    descuento_total: float = Field(..., description="Descuento total aplicado")
    impuestos: float = Field(..., description="Impuestos aplicados")
    total: float = Field(..., description="Total de la venta")
    
    # Información de pago
    metodo_pago: PaymentMethod = Field(..., description="Método de pago")
    monto_pagado: float = Field(..., description="Monto pagado")
    cambio: float = Field(..., description="Cambio entregado")
    
    # Productos de la venta
    products: List[SaleProductResponseDTO] = Field(..., description="Productos de la venta")
    
    # Información adicional
    observaciones: Optional[str] = Field(None, description="Observaciones de la venta")
    direccion_entrega: Optional[str] = Field(None, description="Dirección de entrega")
    telefono_contacto: Optional[str] = Field(None, description="Teléfono de contacto")
    
    # Información del cliente
    client_name: Optional[str] = Field(None, description="Nombre del cliente")
    client_email: Optional[str] = Field(None, description="Email del cliente")
    client_phone: Optional[str] = Field(None, description="Teléfono del cliente")
    
    # Fechas importantes
    fecha_entrega_estimada: Optional[datetime] = Field(None, description="Fecha estimada de entrega")
    fecha_entrega_real: Optional[datetime] = Field(None, description="Fecha real de entrega")
    
    # Campos de auditoría
    state: bool = Field(..., description="Estado activo/inactivo")
    created_at: datetime = Field(..., description="Fecha de creación")
    updated_at: datetime = Field(..., description="Fecha de actualización")


class SaleFilterDTO(BaseModel):
    """DTO para filtrar ventas"""
    client_id: Optional[str] = Field(None, description="ID del cliente")
    tipo_venta: Optional[SaleType] = Field(None, description="Tipo de venta")
    estado: Optional[SaleState] = Field(None, description="Estado de la venta")
    metodo_pago: Optional[PaymentMethod] = Field(None, description="Método de pago")
    fecha_inicio: Optional[datetime] = Field(None, description="Fecha de inicio del rango")
    fecha_fin: Optional[datetime] = Field(None, description="Fecha de fin del rango")
    monto_minimo: Optional[float] = Field(None, ge=0, description="Monto mínimo")
    monto_maximo: Optional[float] = Field(None, ge=0, description="Monto máximo")


class SaleStatsDTO(BaseModel):
    """DTO para estadísticas de ventas"""
    total_ventas: int = Field(..., description="Total de ventas")
    total_pedidos: int = Field(..., description="Total de pedidos")
    ventas_pendientes: int = Field(..., description="Ventas pendientes")
    ventas_proceso: int = Field(..., description="Ventas en proceso")
    ventas_realizadas: int = Field(..., description="Ventas realizadas")
    ventas_canceladas: int = Field(..., description="Ventas canceladas")
    monto_total_ventas: float = Field(..., description="Monto total de ventas")
    monto_promedio_venta: float = Field(..., description="Monto promedio por venta")