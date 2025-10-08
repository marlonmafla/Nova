# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository


class ChangeStateProductUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self, product_code: int, new_state: bool):
        return await self.repository.change_state_product(product_code, new_state)
