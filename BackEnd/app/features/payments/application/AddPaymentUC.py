# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository
from app.features.sales.infrastructure.SalesRepository import SalesRepository
# Application
from app.features.payments.application.GetAllPaymentsUC import GetAllPaymentsUC
from app.features.sales.application.GetSaleByCodeUC import GetSaleByCodeUC
# DTOs
from app.features.payments.DTOs.SendPaymentsDTO import SendPaymentsDTO
# Exceptions
from app.features.sales.exceptions.SaleNotFoundException import SaleNotFoundException
from app.features.payments.exceptions.PaymentPriceInvalidException import PaymentPriceInvalidException
# Shared
from app.shared.utils.FormatDateTime import format_date_time


class AddPaymentUC:
    def __init__(self, repository: PaymentsRepository, sales_repository: SalesRepository):
        self.repository = repository
        self.sales_repository = sales_repository

    async def execute_async(self, payment: SendPaymentsDTO):
        payment.fecha_abono = format_date_time(payment.fecha_abono)

        if payment.monto == 0:
            return print("El monto debe ser superior a 0")

        get_all_payments_uc = GetAllPaymentsUC(repository=self.repository)
        payments_list = await get_all_payments_uc.execute_async(payment.codigo_venta, 1, 999999)

        sales_repository_uc = GetSaleByCodeUC(repository=self.sales_repository)
        sale = await sales_repository_uc.execute_async(payment.codigo_venta)

        if not sale:
            SaleNotFoundException(payment.codigo_venta)

        monto = payment.monto

        if len(payments_list) > 0:
            monto += sum(payment.monto for payment in payments_list if payment.estado != 'Anulado')

        if monto > sale.total:
            raise PaymentPriceInvalidException()

        return await self.repository.add_payment(payment)
