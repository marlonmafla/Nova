# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException

class RolNotFoundException(NotFoundException):
    def __init__(self, id_rol: int):
        super().__init__(detail=f"No se encontró el rol con ID {id_rol}")
