# Shared
from app.shared.exceptions.general.SignatureException import SignatureException


class PaymentSignatureException(SignatureException):
    def __init__(self):
        super().__init__(detail=f"Error al generar la firma para la imagen del abono")
