# FastAPI
from fastapi import status
# Shared
from app.shared.exceptions.AppException import AppException


class ClientHasSalesException(AppException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_409_CONFLICT, detail=f"El cliente tiene ventas asociadas")
