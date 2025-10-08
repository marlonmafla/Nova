# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository


class GetPaymentByCodeUC:
    def __init__(self, repository: PaymentsRepository):
        self.repository = repository

    async def execute_async(self, payment_code: int):
        return await self.repository.get_payment_by_code(payment_code)
