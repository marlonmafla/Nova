# Python
import decimal
# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository


class CalculateAveragueUC:
    def __init__(self, repository: ProductsRepository):
        self.repository = repository

    async def execute_async(self, product_code: int, unit_price: decimal.Decimal, stock: int):
        return await self.repository.calculate_average(product_code, unit_price, stock)
