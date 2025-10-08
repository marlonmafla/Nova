# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository
# DTOs
from app.features.categories.DTOs.CategoriesDTO import CategoriesDTO


class ModifyCategoryUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self, category_code: int, category: CategoriesDTO):
        return await self.repository.modify_category(category_code, category)
