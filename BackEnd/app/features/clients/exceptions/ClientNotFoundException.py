# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class ClientNotFoundException(NotFoundException):
    def __init__(self, client_id: int):
        super().__init__(detail=f"No se encontro el cliente con ID {client_id}")
