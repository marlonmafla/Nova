# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class UserNotFoundException(NotFoundException):
    def __init__(self, id_usuario: int):
        super().__init__(detail=f"No se encontro el usuario con ID {id_usuario}")
