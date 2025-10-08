# Repository
from app.features.purchases.infrastructure.PurchasesRepository import PurchasesRepository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
# Application
from app.features.productssizescolors.application.RemoveStockUC import RemoveStockUC
# Exceptions
from app.features.purchases.exceptions.PurchaseCancellationException import PurchaseCancellationException
from app.features.purchases.exceptions.PurchaseNotFoundException import PurchaseNotFoundException
from app.features.purchases.exceptions.PurchaseAssociationMissingException import PurchaseAssociationMissingException
# Shared
from app.shared.enums.EnumPurchasesState import EnumPurchasesState
from app.shared.exceptions.AppException import AppException


class ChangeStatePurchaseUC:
    def __init__(self, repository: PurchasesRepository, productssizescolors_repository: ProductsSizesColorsRepository):
        self.repository = repository
        self.productssizescolors_repository = productssizescolors_repository

    async def execute_async(self, purchase_code: int, state: EnumPurchasesState):
        remove_stock_uc = RemoveStockUC(repository=self.productssizescolors_repository)

        # Validamos que el estado de la compra sea anulada
        if not state.Anulada:
            raise PurchaseCancellationException()

        # Obtenemos la compra por el codigo
        actual_purchase = await self.repository.get_purchase_by_code(purchase_code)

        # Validamos que la compra exista
        if not actual_purchase:
            raise PurchaseNotFoundException(purchase_code)

        if not actual_purchase.compra_productos:
            raise PurchaseAssociationMissingException()

        # Recorremos los productos relacionado a la compra
        for product in actual_purchase.compra_productos:
            # Llamamos al caso de uso RemoveStock

            try:
                await remove_stock_uc.execute_async(product.codigo_ptc, product.cantidad)
                # Llamamos al repositorio y pasamos el nuevo estado
                return await self.repository.change_state_purchase(purchase_code, state)

            except Exception as e:
                print(e)
                raise AppException(status_code=500, detail="Error inesperado al anular la compra")
