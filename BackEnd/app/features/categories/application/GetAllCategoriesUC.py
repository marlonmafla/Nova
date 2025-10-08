# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository


class GetAllCategoriesUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_categories()
