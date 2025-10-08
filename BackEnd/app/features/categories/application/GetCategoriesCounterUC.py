from app.features.categories.infrastructure.CategoriesRepository import CategoriesRepository


class GetCategoriesCounterUC:
    def __init__(self, repository: CategoriesRepository):
        self.repository = repository

    async def execute_async(self) -> int:
        categories = await self.repository.get_all_categories()
        return len(categories)