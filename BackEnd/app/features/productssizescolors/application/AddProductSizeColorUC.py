# Repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
# DTOs
from app.features.productssizescolors.DTOs.ProductsSizesColorsDTO import ProductsSizesColorsDTO


class AddProductSizeColorUC:
    def __init__(self, repository: ProductsSizesColorsRepository):
        self.repository = repository

    async def execute_async(self, productsizecolor: ProductsSizesColorsDTO):
        actual_productsizecolor = await self.repository.get_productsizecolor_by_ptc(productsizecolor)
        if actual_productsizecolor:
            return actual_productsizecolor

        return await self.repository.add_productsizecolor(productsizecolor)
