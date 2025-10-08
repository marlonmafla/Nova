# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException


class ClientDocumentAlreadyExistException(AlreadyExistException):
    def __init__(self):
        super().__init__(detail="El documento del cliente ya existe")
