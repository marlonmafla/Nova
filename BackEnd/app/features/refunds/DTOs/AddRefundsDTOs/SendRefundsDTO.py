# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
from app.features.refunds.DTOs.AddRefundsDTOs.RefundsProductsDTO import RefundProductsDTO
from enum import Enum
import datetime
import decimal
# Shared
from app.shared.enums.EnumRefundsState import EnumRefundsState


class SendRefundsDTO(BaseModel):
    codigo_venta: int
    fecha_devolucion: Optional[datetime.datetime] = datetime.datetime.now()
    total: Optional[decimal.Decimal] = 0
    estado: Optional[EnumRefundsState] = 'Realizada'
    devolucion_productos: list['RefundProductsDTO']

