# Python
from typing import Optional, Tuple
# FastAPI
from fastapi import APIRouter, Body, Depends, HTTPException, status
# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository

# Repository
from app.features.payments.infrastructure.PaymentsRepository import PaymentsRepository
from app.features.sales.infrastructure.SalesRepository import SalesRepository
# Application
from app.features.payments.application.GetPaymentsCounterUC import GetPaymentsCounterUC
from app.features.payments.application.GetAllPaymentsUC import GetAllPaymentsUC
from app.features.payments.application.GetPaymentByCodeUC import GetPaymentByCodeUC
from app.features.payments.application.AddPaymentUC import AddPaymentUC
from app.features.payments.application.AcceptPaymentUC import AcceptPaymentUC
from app.features.payments.application.RejectPaymentUC import RejectPaymentUC
from app.features.payments.application.CancellatePaymentUC import CancellatePaymentUC
# DTO
from app.features.payments.DTOs.SendPaymentsDTO import SendPaymentsDTO

router = APIRouter()


def get_repository() -> PaymentsRepository:
    return PaymentsRepository()


@router.get("/GetPaymentsCounter/{sales_code}")
async def get_payments_counter(sales_code: int, repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)):
    repository, _ = repo
    use_case = GetPaymentsCounterUC(repository)
    return await use_case.execute_async(sales_code)


@router.get("/GetAllPayments/{sales_code}")
async def get_all_payments(
        sales_code: int,
        page_index: int,
        page_size: int,
        search: Optional[str] = None,
        order_by: Optional[str] = None,
        repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)):
    repository, _ = repo
    use_case = GetAllPaymentsUC(repository)
    return await use_case.execute_async(sales_code, page_index, page_size, search, order_by)


@router.get("/GetPaymentByCode/{payment_code}")
async def get_payment_by_code(
        payment_code: int,
        repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)
):
    repository, _ = repo
    use_case = GetPaymentByCodeUC(repository)
    return await use_case.execute_async(payment_code)


@router.post("/AddPayment")
async def add_payment(
        payment: SendPaymentsDTO,
        repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)
):
    repository, sales_repository = repo
    use_case = AddPaymentUC(repository, sales_repository)
    return await use_case.execute_async(payment)


@router.patch("/AcceptPayment/{payment_code}")
async def accept_payment(
        payment_code: int,
        repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)):
    repository, _ = repo
    use_case = AcceptPaymentUC(repository)
    return await use_case.execute_async(payment_code)


@router.patch("/RejectPayment/{payment_code}")
async def reject_payment(
        payment_code: int,
        repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)):
    repository, _ = repo
    use_case = RejectPaymentUC(repository)
    return await use_case.execute_async(payment_code)


@router.patch("/CancellatePayment/{payment_code}")
async def cancellate_payment(
        payment_code: int,
        repo: Tuple[PaymentsRepository, SalesRepository] = Depends(get_repository)):
    repository, _ = repo
    use_case = CancellatePaymentUC(repository)
    return await use_case.execute_async(payment_code)
