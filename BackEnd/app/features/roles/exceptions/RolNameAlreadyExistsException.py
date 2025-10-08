# Shared
from app.shared.exceptions.unique.AlreadyExistException import AlreadyExistException

class RolNameAlreadyExistsException(AlreadyExistException):
    def __init__(self, name: str):
        super().__init__(detail=f"Ya existe un rol con el nombre '{name}'")