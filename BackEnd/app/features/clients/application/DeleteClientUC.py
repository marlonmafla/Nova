# Client repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository


class DeleteClientUC:
    def __init__(self, repository: ClientsRepository):
        self.repository = repository

    async def execute_async(self, client_id: int):
        return await self.repository.delete_provider(client_id)
