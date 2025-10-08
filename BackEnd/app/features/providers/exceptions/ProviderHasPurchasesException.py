# FastAPI
from fastapi import status
# Shared
from app.shared.exceptions.AppException import AppException


class ProviderHasPurchasesException(AppException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_409_CONFLICT, detail=f"El proveedor tiene compras asociadas")
