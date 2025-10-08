# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException


class ProviderDocumentAlreadyExistException(AlreadyExistException):
    def __init__(self):
        super().__init__(detail="El documento del proveedor ya existe")
