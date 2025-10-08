# Pydantic
from pydantic import BaseModel
# Python
from app.features.refunds.domain.RefundProductsModel import RefundProductsModel
from typing import Optional
import datetime
import decimal
# Shared
from app.shared.enums.EnumRefundsState import EnumRefundsState


class RefundsModel(BaseModel):
    codigo_devolucion: int
    codigo_venta: int
    fecha_devolucion: datetime.datetime
    total: decimal.Decimal
    estado: EnumRefundsState
    devolucion_productos: list['RefundProductsModel']

    class Config:
        from_attributes = True
