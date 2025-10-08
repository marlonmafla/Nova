# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class PaymentNotFoundException(NotFoundException):
    def __init__(self, payment_code: int):
        super().__init__(detail=f"No se encontro el abono con codigo {payment_code}")
