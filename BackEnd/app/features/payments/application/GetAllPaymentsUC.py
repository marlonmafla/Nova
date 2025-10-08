# Python
from typing import Optional
# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository


class GetAllPaymentsUC:
    def __init__(self, repository: PaymentsRepository):
        self.repository = repository

    async def execute_async(
            self,
            sales_code: int,
            page_index: int,
            page_size: int,
            search: Optional[str] = None,
            order_by: Optional[str] = None
    ):
        return await self.repository.get_all_payments(sales_code, page_index, page_size, search, order_by)
