# Purchase repository
from app.features.purchases.infrastructure.PurchasesRepository import PurchasesRepository


class GetPurchaseByCodeUC:
    def __init__(self, repository: PurchasesRepository):
        self.repository = repository

    async def execute_async(self, purchase_code: int):
        return await self.repository.get_purchase_by_code(purchase_code)
