# Pydantic
from pydantic import BaseModel
# Python
import datetime
import decimal
# Model
from app.features.providers.domain.ProvidersModel import ProvidersModel
# Shared
from app.shared.enums.EnumPurchasesState import EnumPurchasesState


class GetPurchasesDTO(BaseModel):
    codigo_compra: int
    fecha_compra: datetime.datetime
    estado: EnumPurchasesState
    total: decimal.Decimal
    proveedor: str
