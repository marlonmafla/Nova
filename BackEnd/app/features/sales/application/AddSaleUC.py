import decimal
# Application
from app.features.productssizescolors.application.RemoveStockUC import RemoveStockUC
# Repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
from app.features.sales.infrastructure.SalesRepository import SalesRepository
# DTO
from app.features.sales.DTOs.SendSalesDTO import SendSalesDTO
# Exceptions
from app.features.sales.exceptions.SaleAssociationMissingException import SaleAssociationMissingException
from app.features.sales.exceptions.OrderAssociationMissingException import OrderAssociationMissingException
# Shared
from app.shared.utils.FormatDateTime import format_date_time

class AddSaleUC:
    def __init__(
            self,
            repository: SalesRepository,
            productssizescolors_repository: ProductsSizesColorsRepository,
    ):
        self.repository = repository
        self.productssizescolors_repository = productssizescolors_repository

    async def execute_async(self, sale: SendSalesDTO):
        # Total de la compra
        total = decimal.Decimal(0)

        # Formato para las fechas
        sale.fecha_venta = format_date_time(sale.fecha_venta)

        if len(sale.venta_productos) == 0 and sale.tipo_venta == "Venta":
            SaleAssociationMissingException()
        elif len(sale.venta_productos) == 0 and sale.tipo_venta == "Pedido":
            OrderAssociationMissingException()
        # Recorremos los productos de la lista
        for product in sale.venta_productos:
            subtotal = decimal.Decimal(0)

            # Llamamos al caso de uso RemoveStock
            remove_stock_uc = RemoveStockUC(repository=self.productssizescolors_repository)
            await remove_stock_uc.execute_async(product.codigo_ptc, product.cantidad)

            # Calculamos el subtotal y lo vamos sumamos al total
            subtotal += product.cantidad * product.precio_unitario
            total += subtotal
        sale.total = total
        return await self.repository.add_sale(sale)