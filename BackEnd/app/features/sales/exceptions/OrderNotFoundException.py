# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class OrderNotFoundException(NotFoundException):
    def __init__(self, order_code: int):
        super().__init__(detail=f"No se encontro el pedido con codigo {order_code}")
