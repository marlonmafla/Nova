# Repository

from app.features.sales.infrastructure.SalesRepository import SalesRepository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
# Application
from app.features.productssizescolors.application.AddStockUC import AddStockUC
# Exceptions
from app.features.sales.exceptions.SaleCancellationException import SaleCancellationException
from app.features.sales.exceptions.SaleNotFoundException import SaleNotFoundException
from app.features.sales.exceptions.SaleAssociationMissingException import SaleAssociationMissingException
# Shared
from app.shared.enums.EnumSalesState import EnumSalesState
from app.shared.exceptions.AppException import AppException


class ChangeStateSaleUC:
    def __init__(self, repository: SalesRepository, productssizescolors_repository: ProductsSizesColorsRepository):
        self.repository = repository
        self.productssizescolors_repository = productssizescolors_repository

    async def execute_async(self, sale_code: int, state: EnumSalesState):
        add_stock_uc = AddStockUC(repository=self.productssizescolors_repository)

        if not state.Anulada:
            raise SaleCancellationException()
        
        actual_sale = await self.repository.get_sale_by_code(sale_code)


        if not actual_sale:
            raise SaleNotFoundException(sale_code)

        if not actual_sale.venta_productos:
            raise SaleAssociationMissingException()


        for product in actual_sale.venta_productos:

            try:
                await add_stock_uc.execute_async(product.codigo_ptc, product.cantidad)
                return await self.repository.change_state_sale(sale_code, state)

            except Exception as e:
                print(e)
                raise AppException(status_code=500, detail="Error inesperado al anular la venta")
