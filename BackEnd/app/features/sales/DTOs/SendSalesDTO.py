# Pydantic
from pydantic import BaseModel
# Python
from typing import List, Optional
import datetime
import decimal
# Sales
from app.features.sales.DTOs.SalesProductsDTO import SalesProductsDTO
# Shared
from app.shared.enums.EnumSalesState import EnumSalesState
from app.shared.enums.EnumSalesType import EnumSalesType


class SendSalesDTO(BaseModel):
    id_cliente: int
    fecha_venta: Optional[datetime.datetime] = datetime.datetime.now()
    tipo_venta: EnumSalesType
    estado: EnumSalesState
    total: Optional[decimal.Decimal] = 0
    venta_productos: List['SalesProductsDTO']