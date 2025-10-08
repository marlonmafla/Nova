# Python
from typing import Optional
# FastAPI
from fastapi import APIRouter, Body
# Repository
from app.features.Brands.infrastructure.BrandsRepository import BrandsRepository
# Application
from app.features.Brands.application.GetAllBrandsUC import GetAllBrandsUC
from app.features.Brands.application.GetBrandByCodeUC import GetBrandByCodeUC
from app.features.Brands.application.AddBrandUC import AddBrandUC
from app.features.Brands.application.ModifyBrandUC import ModifyBrandUC
from app.features.Brands.application.DeleteBrandUC import DeleteBrandUC
# DTOs
from app.features.Brands.DTOs.BrandsDTO import BrandsDTO

router = APIRouter()


def get_repository() -> BrandsRepository:
    return BrandsRepository()


@router.get("/GetAllBrands")
async def get_all_brands():
    repository = get_repository()
    use_case = GetAllBrandsUC(repository)
    return await use_case.execute_async()


@router.get("/GetBrandByCode/{brand_code}")
async def get_brand_by_code(brand_code: int):
    repository = get_repository()
    use_case = GetBrandByCodeUC(repository)
    return await use_case.execute_async(brand_code)


@router.get("/GetBrandById/{brand_code}")
async def get_brand_by_id(brand_code: int):
    repository = get_repository()
    use_case = GetBrandByCodeUC(repository)
    return await use_case.execute_async(brand_code)


@router.get("/GetBrandsCounter")
async def get_brands_counter():
    repository = get_repository()
    brands = await repository.get_all_brands()
    return len(brands)


@router.post("/AddBrand")
async def add_brand(brand: BrandsDTO):
    repository = get_repository()
    use_case = AddBrandUC(repository)
    return await use_case.execute_async(brand)


@router.put("/ModifyBrand/{brand_code}")
async def modify_brand(
        brand_code: int,
        brand: BrandsDTO
):
    repository = get_repository()
    use_case = ModifyBrandUC(repository)
    return await use_case.execute_async(brand_code, brand)


@router.delete("/DeleteBrand/{brand_code}")
async def delete_brand(brand_code: int):
    repository = get_repository()
    use_case = DeleteBrandUC(repository)
    return await use_case.execute_async(brand_code)


@router.patch("/ChangeStateBrand/{brand_code}")
async def change_state_brand(
        brand_code: int,
        new_state: bool = Body(...)
):
    repository = get_repository()
    return await repository.change_state_brand(brand_code, new_state)
