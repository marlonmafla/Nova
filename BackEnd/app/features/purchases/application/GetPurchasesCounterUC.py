# Repository
from app.features.purchases.infrastructure.PurchasesRepository import PurchasesRepository


class GetPurchasesCounterUC:
    def __init__(self, repository: PurchasesRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_purchases_counter()
