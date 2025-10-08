# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository


class GetAllProductsUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_products()
