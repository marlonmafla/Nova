# FastAPI
from fastapi import status
# Shared
from app.shared.exceptions.AppException import AppException


class PriceInvalidException(AppException):
    def __init__(self, detail):
        super().__init__(status_code=status.HTTP_400_BAD_REQUEST, detail=detail)
