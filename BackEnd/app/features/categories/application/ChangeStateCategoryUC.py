# Repository
from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository


class ChangeStateCategoryUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self, category_code: int, new_state: bool):
        return await self.repository.change_state_category(category_code, new_state)
