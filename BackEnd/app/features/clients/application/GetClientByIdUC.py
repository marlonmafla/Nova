# Clients repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository


class GetClientByIdUC:
    def __init__(self, repository: ClientsRepository):
        self.repository = repository

    async def execute_async(self, client_id: int):
        return await self.repository.get_client_by_id(client_id)
