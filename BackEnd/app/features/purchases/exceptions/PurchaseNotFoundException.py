# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class PurchaseNotFoundException(NotFoundException):
    def __init__(self, purchase_code: int):
        super().__init__(detail=f"No se encontro la compra con codigo {purchase_code}")
