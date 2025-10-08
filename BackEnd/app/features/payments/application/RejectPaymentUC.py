# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository


class RejectPaymentUC:
    def __init__(self, repository: PaymentsRepository):
        self.repository = repository

    async def execute_async(self, payment_code: int):
        return await self.repository.reject_payment(payment_code)
