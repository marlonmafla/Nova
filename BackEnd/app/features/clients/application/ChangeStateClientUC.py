# Clients repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository

class ChangeStateClientUC:
    def __init__(self, repository: ClientsRepository):
        self.repository = repository

    async def execute_async(self, clients_id: int, new_state: bool):
        return await self.repository.change_state_client(clients_id, new_state)
