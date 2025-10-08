# Pydantic
from pydantic import BaseModel
# Python
from typing import List
import datetime
import decimal
# Sales
from app.features.sales.domain.SaleProductsModel import SaleProductsModel
# Shared
from app.shared.enums.EnumSalesState import EnumSalesState
from app.shared.enums.EnumSalesType import EnumSalesType


class SalesModel(BaseModel):
    codigo_venta: int
    cliente: str
    fecha_venta: datetime.datetime
    tipo_venta: EnumSalesType
    estado: EnumSalesState
    total: decimal.Decimal
    venta_productos: List['SaleProductsModel']

    class Config:
        from_attributes = True
