# Sales repository
from app.features.sales.infrastructure.SalesRepository import SalesRepository


class GetSaleByCodeUC:
    def __init__(self, repository: SalesRepository):
        self.repository = repository

    async def execute_async(self, sale_code: int):
        return await self.repository.get_sale_by_code(sale_code)
