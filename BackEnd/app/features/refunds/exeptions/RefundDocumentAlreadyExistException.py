# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException


class RefundDocumentAlreadyExistException(AlreadyExistException):
    def __init__(self):
        super().__init__(detail="El documento del proveedo ya existe")
