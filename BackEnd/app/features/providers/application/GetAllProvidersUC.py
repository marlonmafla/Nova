# Python
from typing import Optional
# Repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository


class GetAllProvidersUC:
    def __init__(self, repository: ProvidersRepository):
        self.repository = repository

    async def execute_async(
            self,
            page_index: int,
            page_size: int,
            search: Optional[str] = None,
            order_by: Optional[str] = None
    ):
        return await self.repository.get_all_providers(page_index, page_size, search, order_by)
