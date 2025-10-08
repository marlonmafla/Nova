# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository


class GetCategoryByCodeUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self, category_code: int):
        return await self.repository.get_category_by_code(category_code)
