# Pydantic
from pydantic import BaseModel
# Python
from typing import List
import datetime
import decimal
# Purchases
from app.features.purchases.domain.PurchaseProductsModel import PurchaseProductsModel
# Shared
from app.shared.enums.EnumPurchasesState import EnumPurchasesState


class PurchasesModel(BaseModel):
    codigo_compra: int
    fecha_compra: datetime.datetime
    fecha_registro: datetime.datetime
    proveedor: str
    estado: EnumPurchasesState
    total: decimal.Decimal
    compra_productos: List['PurchaseProductsModel']

    class Config:
        from_attributes = True
