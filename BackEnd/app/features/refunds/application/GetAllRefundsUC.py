# Refunds repository
from app.features.refunds.infrastructure.RefundsRepository import RefundsRepository

class GetAllRefundsUC:
    def __init__(self, repository: RefundsRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_refunds()
