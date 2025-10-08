# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class SaleNotFoundException(NotFoundException):
    def __init__(self, sale_code: int):
        super().__init__(detail=f"No se encontro la venta con codigo {sale_code}")
