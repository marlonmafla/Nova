# Shared
from app.shared.exceptions.general.NotFoundException import NotFoundException


class ProviderNotFoundException(NotFoundException):
    def __init__(self, provider_id: int):
        super().__init__(detail=f"No se encontro el proveedor con ID {provider_id}")
