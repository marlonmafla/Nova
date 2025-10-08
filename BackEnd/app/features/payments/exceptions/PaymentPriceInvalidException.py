# Shared
from app.shared.exceptions.numbers.PriceInvalidException import PriceInvalidException


class PaymentPriceInvalidException(PriceInvalidException):
    def __init__(self):
        super().__init__(detail=f"El monto es superior al total del pedido")
