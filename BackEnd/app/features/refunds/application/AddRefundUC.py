# Python
import decimal
# repository
from app.features.refunds.infrastructure.RefundsRepository import RefundsRepository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository
# DTO
from app.features.refunds.DTOs.AddRefundsDTOs.SendRefundsDTO import SendRefundsDTO
from app.features.purchases.DTOs.AddPurchaseDTOs.PurchasesProductsDTO import PurchasesProductsDTO
from app.features.productssizescolors.DTOs.ProductsSizesColorsDTO import ProductsSizesColorsDTO
# Application
from app.features.productssizescolors.application.AddProductSizeColorUC import AddProductSizeColorUC
from app.features.productssizescolors.application.AddStockUC import AddStockUC
from app.features.products.application.CalculateAveragueUC import CalculateAveragueUC
# Exceptions
from app.features.purchases.exceptions.PurchaseAssociationMissingException import PurchaseAssociationMissingException
from app.features.products.exceptions.ProductPriceInvalidException import ProductPriceInvalidException
# Shared
from app.shared.utils.FormatDateTime import format_date_time


class AddRefundUC:
    def __init__(
            self,
            repository: RefundsRepository,
            productssizescolors_repository: ProductsSizesColorsRepository,
            products_repository: ProductsRepository
    ):
        self.repository = repository
        self.productssizescolors_repository = productssizescolors_repository
        self.products_repository = products_repository

    async def execute_async(self, purchase: SendRefundsDTO):
        # Total de la compra
        total = decimal.Decimal(0)

        # Formato para las fechas
        purchase.fecha_registro = format_date_time(purchase.fecha_registro)
        purchase.fecha_compra = format_date_time(purchase.fecha_compra)

        if len(purchase.add_purchase_list) == 0:
            raise PurchaseAssociationMissingException()

        # Recorremos los productos de la lista
        for product in purchase.add_purchase_list:
            total_stock = 0

            if product.precio_unitario <= 0:
                raise ProductPriceInvalidException()

            # Recorremos cada talla y color del producto
            for size_color in product.ptc_list:
                # Creamos el subtotal
                subtotal = decimal.Decimal(0)

                # Creamos una nueva instancia del DTO de ProductsSizeColors
                new_productsizecolor = ProductsSizesColorsDTO(
                    refencia=size_color.referencia,
                    codigo_producto=product.codigo_producto,
                    codigo_talla=size_color.codigo_talla,
                    codigo_color=size_color.codigo_color
                )

                # Llamamos al caso de uso AddProductSizeColor
                add_product_size_color_uc = AddProductSizeColorUC(repository=self.productssizescolors_repository)
                productsizecolor = await add_product_size_color_uc.execute_async(new_productsizecolor)

                # Llamamos al caso de uso AddStock
                add_stock_uc = AddStockUC(repository=self.productssizescolors_repository)
                await add_stock_uc.execute_async(productsizecolor.codigo_ptc, size_color.cantidad)

                total_stock += size_color.cantidad

                # Calculamos el subtotal y lo vamos sumamos al total
                subtotal += size_color.cantidad * product.precio_unitario
                total += subtotal

                # Creamos una instancia del DTO de PuchaseProductos
                new_purchase_products = PurchasesProductsDTO(
                    codigo_ptc=productsizecolor.codigo_ptc,
                    precio_unitario=product.precio_unitario,
                    cantidad=size_color.cantidad,
                    subtotal=subtotal
                )

                # Agregamos a la compra los productos
                purchase.compra_productos.append(new_purchase_products)

            calculate_average_uc = CalculateAveragueUC(repository=self.products_repository)
            await calculate_average_uc.execute_async(product.codigo_producto, product.precio_unitario, total_stock)

        # Agregamos el total a la compra
        purchase.total = total

        # Llamamos al repositorio y le pasamos la compra
        return await self.repository.add_purchase(purchase)
