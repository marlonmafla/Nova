# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException


class UserEmailAlreadyExistException(AlreadyExistException):
    def __init__(self):
        super().__init__(detail="El correo del usuario ya existe")
