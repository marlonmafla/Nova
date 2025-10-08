# Repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository


class GetProductSizeColorByCodeUC:
    def __init__(self, repository: ProductsSizesColorsRepository):
        self.repository = repository

    async def execute_async(self, productsizecolor_code: int):
        return await self.repository.get_productsizecolor_by_code(productsizecolor_code)
