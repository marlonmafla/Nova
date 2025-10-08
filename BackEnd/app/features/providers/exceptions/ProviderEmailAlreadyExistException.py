# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException


class ProviderEmailAlreadyExistException(AlreadyExistException):
    def __init__(self):
        super().__init__(detail="El correo del proveedor ya existe")
