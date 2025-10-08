# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository
# DTOs
from app.features.products.DTOs.ProductsDTO import ProductsDTO


class ModifyProductUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self, product_code: int, product: ProductsDTO):
        return await self.repository.modify_product(product_code, product)
