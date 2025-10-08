# Pydantic
from pydantic import BaseModel
# Python
import datetime
import decimal
# Shared
from app.shared.enums.EnumPaymentsState import EnumPaymentsState


class PaymentsModel(BaseModel):
    codigo_abono: int
    codigo_venta: int
    fecha_abono: datetime.datetime
    monto: decimal.Decimal
    estado: EnumPaymentsState
    cliente: str
    total: decimal.Decimal

    class Config:
        from_attributes = True
