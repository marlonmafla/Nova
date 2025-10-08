# FastAPI
from fastapi import status
# Shared
from app.shared.exceptions.AppException import AppException

class EntityHasRelationsException(AppException):
    def __init__(self, detail: str):
        super().__init__(status_code=status.HTTP_409_CONFLICT, detail=detail)
