# Shared
from app.shared.exceptions.state.CancellationException import CancellationException


class OrderCancellationException(CancellationException):
    def __init__(self):
        super().__init__(detail=f"No se puede anular el pedido")
