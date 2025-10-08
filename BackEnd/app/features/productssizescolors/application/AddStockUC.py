# repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository


class AddStockUC:

    def __init__(self, repository: ProductsSizesColorsRepository):
        self.repository = repository

    async def execute_async(self, productsizecolor_code: int, stock: int):
        return await self.repository.add_stock(productsizecolor_code, stock)
