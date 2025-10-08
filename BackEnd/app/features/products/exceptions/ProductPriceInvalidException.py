# FastAPI
from fastapi import status
# Shared
from app.shared.exceptions.numbers.PriceInvalidException import PriceInvalidException


class ProductPriceInvalidException(PriceInvalidException):
    def __init__(self):
        super().__init__(detail="El precio del producto es invalido")
