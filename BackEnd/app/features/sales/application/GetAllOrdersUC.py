# Sales repository
from app.features.sales.infrastructure.SalesRepository import SalesRepository


class GetAllOrdersUC:
    def __init__(self, repository: SalesRepository):
        self.repository = repository

    async def execute_async(self, page_index: int, page_size: int):
        return await self.repository.get_all_orders(page_index, page_size)
