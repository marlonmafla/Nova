# Python
from typing import Optional, Tuple
# FastAPI
from fastapi import APIRouter, Body, Depends, HTTPException, status
# Repository
from app.features.purchases.infrastructure.PurchasesRepository import PurchasesRepository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository
# Application
from app.features.purchases.application.GetAllPurchasesUC import GetAllPurchasesUC
from app.features.purchases.application.GetPurchasesCounterUC import GetPurchasesCounterUC
from app.features.purchases.application.AddPurchaseUC import AddPurchaseUC
from app.features.purchases.application.GetPurchaseByCodeUC import GetPurchaseByCodeUC
from app.features.purchases.application.ChangeStatePurchaseUC import ChangeStatePurchaseUC
# DTO
from app.features.purchases.DTOs.AddPurchaseDTOs.SendPurchaseDTO import SendPurchaseDTO
# Shared
from app.shared.enums.EnumPurchasesState import EnumPurchasesState

router = APIRouter()


def get_repository() -> PurchasesRepository:
    return PurchasesRepository()


@router.get("/GetPurchasesCounter")
async def get_purchases_counter(repos: Tuple[
            PurchasesRepository,
            ProductsSizesColorsRepository,
            ProductsRepository
        ] = Depends(get_repository)):
    repository, _, _ = repos
    use_case = GetPurchasesCounterUC(repository)
    return await use_case.execute_async()


@router.get("/GetAllPurchases")
async def get_all_purchases(
        page_index: int,
        page_size: int,
        search: Optional[str] = None,
        order_by: Optional[str] = None,
        repos: Tuple[
            PurchasesRepository,
            ProductsSizesColorsRepository,
            ProductsRepository
        ] = Depends(get_repository)):
    repository, _, _ = repos
    use_case = GetAllPurchasesUC(repository)
    return await use_case.execute_async(page_index, page_size, search, order_by)


@router.get("/GetPurchaseByCode/{purchase_code}")
async def get_purchase_by_code(
        purchase_code: int,
        repos: Tuple[PurchasesRepository, ProductsSizesColorsRepository, ProductsRepository] = Depends(get_repository)
):
    repository, _, _ = repos
    use_case = GetPurchaseByCodeUC(repository)
    return await use_case.execute_async(purchase_code)


@router.post("/AddPurchase")
async def add_purchase(
        purchase: SendPurchaseDTO,
        repos: Tuple[PurchasesRepository, ProductsSizesColorsRepository, ProductsRepository] = Depends(get_repository)
):
    repository, productssizescolors_repository, products_repository = repos
    use_case = AddPurchaseUC(repository, productssizescolors_repository, products_repository)
    return await use_case.execute_async(purchase)


@router.patch("/ChangeStatePurchase/{purchase_code}")
async def change_state_purchase(
        purchase_code: int,
        state: EnumPurchasesState = Body(...),
        repos: Tuple[PurchasesRepository, ProductsSizesColorsRepository, ProductsRepository] = Depends(get_repository)
):
    repository, productssizescolors_repository, products_repository = repos
    use_case = ChangeStatePurchaseUC(repository, productssizescolors_repository)
    return await use_case.execute_async(purchase_code, state)
