# Clients repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository
# Clients DTO
from app.features.clients.DTOs.SendClientsDTO import SendClientsDTO


class ModifyClientUC:
    def __init__(self, repository: ClientsRepository):
        self.repository = repository

    async def execute_async(self, client_id: int, client: SendClientsDTO):
        return await self.repository.modify_client(client_id, client)
