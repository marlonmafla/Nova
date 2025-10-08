# Pydantic
from pydantic import BaseModel
# Python
from typing import Optional
import datetime
import decimal
# Shared
from app.shared.enums.EnumPaymentsState import EnumPaymentsState


class SendPaymentsDTO(BaseModel):
    codigo_venta: int
    fecha_abono: Optional[datetime.datetime] = datetime.datetime.now()
    monto: decimal.Decimal
    estado: Optional[EnumPaymentsState] = 'Pendiente'
