# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository
# DTOs
from app.features.products.DTOs.ProductsDTO import ProductsDTO


class AddProductUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self, product: ProductsDTO):
        return await self.repository.add_product(product)
