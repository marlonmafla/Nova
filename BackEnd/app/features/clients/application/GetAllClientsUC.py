# Client repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository


class GetAllClientsUC:
    def __init__(self, repository: ClientsRepository):
        self.repository = repository

    async def execute_async(self, page_index: int, page_size: int):
        return await self.repository.get_all_clients(page_index, page_size)
