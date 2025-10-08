# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository


class DeleteProductUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self, product_code: int):
        return await self.repository.delete_product(product_code)
