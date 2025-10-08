# Clients repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository
# Clients DTO
from app.features.clients.DTOs.SendClientsDTO import SendClientsDTO


class AddClientUC:
    def __init__(self, repository: ClientsRepository):
        self.repository = repository

    async def execute_async(self, client: SendClientsDTO):
        return await self.repository.add_client(client)
