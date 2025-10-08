# Python
from typing import Optional
# FastAPI
from fastapi import APIRouter, Body, Depends
# Repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository

# Repository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
# Application
from app.features.productssizescolors.application.GetProductSizeColorByCodeUC import GetProductSizeColorByCodeUC
from app.features.productssizescolors.application.AddProductSizeColorUC import AddProductSizeColorUC
# DTOs
from app.features.productssizescolors.DTOs.ProductsSizesColorsDTO import ProductsSizesColorsDTO

router = APIRouter()


def get_repository() -> ProductsSizesColorsRepository:
    return ProductsSizesColorsRepository()


@router.get("/GetProductSizeColorByCode/{productsizecolor_code}")
async def get_product_by_code(
        productsizecolor_code: int,
        repository: ProductsSizesColorsRepository = Depends(get_repository)
):
    use_case = GetProductSizeColorByCodeUC(repository)
    return await use_case.execute_async(productsizecolor_code)


@router.post("/AddProductSizeColor")
async def add_product(productsizecolor: ProductsSizesColorsDTO, repository: ProductsSizesColorsRepository = Depends(get_repository)):
    use_case = AddProductSizeColorUC(repository)
    return await use_case.execute_async(productsizecolor)
