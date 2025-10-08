# Shared
from app.shared.exceptions.state.CancellationException import CancellationException


class SaleCancellationException(CancellationException):
    def __init__(self):
        super().__init__(detail=f"No se puede anular la venta")
