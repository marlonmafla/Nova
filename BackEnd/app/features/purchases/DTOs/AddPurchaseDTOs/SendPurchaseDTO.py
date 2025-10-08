# Pydantic
from pydantic import BaseModel
# Python
from typing import List, Optional
import datetime
import decimal
# Purchases
from app.features.purchases.DTOs.AddPurchaseDTOs.PurchasesProductsListDTO import PurchasesProductsListDTO
from app.features.purchases.DTOs.AddPurchaseDTOs.PurchasesProductsDTO import PurchasesProductsDTO
# Shared
from app.shared.enums.EnumPurchasesState import EnumPurchasesState


class SendPurchaseDTO(BaseModel):
    fecha_compra: datetime.datetime
    fecha_registro: Optional[datetime.datetime] = datetime.datetime.now()
    id_proveedor: int
    estado: Optional[EnumPurchasesState] = 'Realizada'
    total: Optional[decimal.Decimal] = 0
    add_purchase_list: List['PurchasesProductsListDTO']
    compra_productos: Optional[List['PurchasesProductsDTO']] = []
