# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class RefundNotFoundException(NotFoundException):
    def __init__(self, codigo_devolucion: int):
        super().__init__(detail=f"No se encontro el proveedor con ID {codigo_devolucion}")
