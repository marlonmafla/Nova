# Python
from typing import Optional
# Purchases repository
from app.features.purchases.infrastructure.PurchasesRepository import PurchasesRepository


class GetAllPurchasesUC:
    def __init__(self, repository: PurchasesRepository):
        self.repository = repository

    async def execute_async(
            self,
            page_index: int,
            page_size: int,
            search: Optional[str] = None,
            order_by: Optional[str] = None
    ):
        return await self.repository.get_all_purchases(page_index, page_size, search, order_by)
