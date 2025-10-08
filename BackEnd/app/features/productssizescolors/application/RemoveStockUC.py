# repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository


class RemoveStockUC:

    def __init__(self, repository: ProductsSizesColorsRepository):
        self.repository = repository

    async def execute_async(self, productsizecolor_code: int, stock: int):
        actual_ptc = await self.repository.get_productsizecolor_by_code(productsizecolor_code)

        if actual_ptc.stock < stock:
            return print("No hay suficiente stock")

        return await self.repository.remove_stock(productsizecolor_code, stock)
