# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository


class CancellatePaymentUC:
    def __init__(self, repository: PaymentsRepository):
        self.repository = repository

    async def execute_async(self, payment_code: int):
        return await self.repository.cancellate_payment(payment_code)
