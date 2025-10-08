# SQLAlchemy
# from sqlalchemy.ext.asyncio import AsyncSession
# from sqlalchemy import select, desc
# Context
# from app.context.FashionLabContext import ProductsCategory
# DTOs
from app.features.categories.DTOs.CategoriesDTO import CategoriesDTO
# Model
from app.features.categories.domain.CategoriesModel import CategoriesModel
# Domain
from app.features.categories.domain.Category import Category


class CategoriesRepository:
    def __init__(self):
        pass

    async def get_all_categories(self) -> list[CategoriesModel]:
        categories = await Category.find_all().to_list()
        return [CategoriesModel.model_validate(category.model_dump()) for category in categories]

    async def get_category_by_code(self, category_code: int):
        category = await Category.find_one(Category.codigo_categoria == category_code)
        return CategoriesModel.model_validate(category.model_dump()) if category else None

    async def add_category(self, category: CategoriesDTO) -> CategoriesModel:
        # Generar un codigo_categoria incremental si no viene definido
        existing = await Category.find_all().to_list()
        max_code = max([c.codigo_categoria or 0 for c in existing], default=0)
        next_code = max_code + 1

        new_category = Category(**category.dict())
        # Asignar código
        new_category.codigo_categoria = next_code
        await new_category.insert()
        return CategoriesModel.model_validate(new_category.model_dump())

    async def modify_category(self, category_code: int, category: CategoriesDTO) -> CategoriesModel:
        existing_category = await Category.find_one(Category.codigo_categoria == category_code)
        if not existing_category:
            raise Exception("Categoría no encontrada")
        
        for key, value in category.dict(exclude_unset=True).items():
            setattr(existing_category, key, value)

        await existing_category.save()
        return CategoriesModel.model_validate(existing_category.model_dump())

    async def delete_category(self, category_code: int):
        category = await Category.find_one(Category.codigo_categoria == category_code)
        if not category:
            raise Exception("Categoría no encontrada")
        
        await category.delete()
        return CategoriesModel.model_validate(category.model_dump())

    async def change_state_category(self, category_code: int, new_state: bool):
        category = await Category.find_one(Category.codigo_categoria == category_code)
        if not category:
            raise Exception("Categoría no encontrada")
        
        category.estado = new_state
        await category.save()
        return CategoriesModel.model_validate(category.model_dump())
