# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository


class GetProductByCodeUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self, product_code: int):
        return await self.repository.get_product_by_code(product_code)
