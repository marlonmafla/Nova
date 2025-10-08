# FastAPI
from fastapi import APIRouter, Body
# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository
# Application
from app.features.categories.application.GetAllCategoriesUC import GetAllCategoriesUC
from app.features.categories.application.GetCategoriesCounterUC import GetCategoriesCounterUC
from app.features.categories.application.GetCategoryByCodeUC import GetCategoryByCodeUC
from app.features.categories.application.AddCategoryUC import AddCategoryUC
from app.features.categories.application.ModifyCategoryUC import ModifyCategoryUC
from app.features.categories.application.DeleteCategoryUC import DeleteCategoryUC
from app.features.categories.application.ChangeStateCategoryUC import ChangeStateCategoryUC
# DTOs
from app.features.categories.DTOs.CategoriesDTO import CategoriesDTO

router = APIRouter()


def get_repository() -> CategoriesRepository:
    return CategoriesRepository()


@router.get("/GetAllCategories")
async def get_all_categories():
    repository = get_repository()
    use_case = GetAllCategoriesUC(repository)
    return await use_case.execute_async()


@router.get("/GetCategoriesCounter")
async def get_categories_counter():
    repository = get_repository()
    use_case = GetCategoriesCounterUC(repository)
    return await use_case.execute_async()


@router.get("/GetCategoryByCode/{category_code}")
async def get_category_by_code(category_code: int):
    repository = get_repository()
    use_case = GetCategoryByCodeUC(repository)
    return await use_case.execute_async(category_code)


@router.post("/AddCategory")
async def add_category(category: CategoriesDTO):
    repository = get_repository()
    use_case = AddCategoryUC(repository)
    return await use_case.execute_async(category)


@router.put("/ModifyCategory/{category_code}")
async def modify_provider(
        category_code: int,
        category: CategoriesDTO
):
    repository = get_repository()
    use_case = ModifyCategoryUC(repository)
    return await use_case.execute_async(category_code, category)


@router.delete("/DeleteCategory/{category_code}")
async def delete_category(category_code: int):
    repository = get_repository()
    use_case = DeleteCategoryUC(repository)
    return await use_case.execute_async(category_code)


@router.patch("/ChangeStateCategory/{category_code}")
async def change_state_category(
        category_code: int,
        new_state: bool = Body(...)
):
    repository = get_repository()
    use_case = ChangeStateCategoryUC(repository)
    return await use_case.execute_async(category_code, new_state)
