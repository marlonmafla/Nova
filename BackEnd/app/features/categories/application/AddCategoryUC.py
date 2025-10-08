# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository
# DTOs
from app.features.categories.DTOs.CategoriesDTO import CategoriesDTO


class AddCategoryUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self, category: CategoriesDTO):
        return await self.repository.add_category(category)
