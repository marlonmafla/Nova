# refunds repository
from app.features.refunds.infrastructure.RefundsRepository import RefundsRepository


class GetRefundByIdUC:
    def __init__(self, repository: RefundsRepository):
        self.repository = repository

    async def execute_async(self, codigo_devolucion: int):
        return await self.repository.get_purchase_by_code(codigo_devolucion)
