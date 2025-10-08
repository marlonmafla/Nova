# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException


class ClientEmailAlreadyExistException(AlreadyExistException):
    def __init__(self):
        super().__init__(detail="El correo del cliente ya existe")
