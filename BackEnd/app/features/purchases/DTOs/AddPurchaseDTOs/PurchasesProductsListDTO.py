# Pydantic
from pydantic import BaseModel
# Python
from typing import List, Optional
import decimal
# Purchases
from app.features.purchases.DTOs.AddPurchaseDTOs.AddPurchasePTCListDTO import AddPurchasePTCListDTO
# Shared


class PurchasesProductsListDTO(BaseModel):
    codigo_producto: int
    precio_unitario: Optional[decimal.Decimal] = 0
    ptc_list: List['AddPurchasePTCListDTO']
