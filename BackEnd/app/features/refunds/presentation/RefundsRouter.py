# Python
from typing import Optional
# FastAPI
from fastapi import APIRouter, Body, Depends, HTTPException, status
# Repository
from app.features.refunds.infrastructure.RefundsRepository import RefundsRepository
# Application
from app.features.refunds.application.GetAllRefundsUC import GetAllRefundsUC
from app.features.refunds.application.GetRefundByIdUC import GetRefundByIdUC
from app.features.refunds.application.AddRefundUC import AddRefundUC
# DTO
from app.features.refunds.DTOs.AddRefundsDTOs.SendRefundsDTO import SendRefundsDTO

router = APIRouter()


def get_repository() -> RefundsRepository:
    return RefundsRepository()


@router.get("/GetAllRefunds")
async def get_all_refunds(repository: RefundsRepository = Depends(get_repository)):
    use_case = GetAllRefundsUC(repository)
    return await use_case.execute_async()


@router.get("/GetRefundById/{codigo_devolucion}")
async def get_refund_by_id(codigo_devolucion: int, repository: RefundsRepository = Depends(get_repository)):
    use_case = GetRefundByIdUC(repository)
    return await use_case.execute_async(codigo_devolucion)


@router.post("/AddRefund")
async def add_refund(refund: SendRefundsDTO, repository: RefundsRepository = Depends(get_repository)):
    use_case = AddRefundUC(repository)
    return await use_case.execute_async(refund)

