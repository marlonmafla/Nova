# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository


class DeleteCategoryUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self, category_code: int):
        return await self.repository.delete_category(category_code)
