# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository


class GetPaymentsCounterUC:
    def __init__(self, repository: PaymentsRepository):
        self.repository = repository

    async def execute_async(self, sales_code: int):
        return await self.repository.get_payments_counter(sales_code)
