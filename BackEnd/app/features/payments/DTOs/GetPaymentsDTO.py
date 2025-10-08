# Pydantic
from pydantic import BaseModel
# Python
import datetime
import decimal
# Shared
from app.shared.enums.EnumPaymentsState import EnumPaymentsState


class GetPaymentsDTO(BaseModel):
    codigo_abono: int
    cliente: str
    fecha_abono: datetime.datetime
    monto: decimal.Decimal
    estado: EnumPaymentsState
