# Repository
from app.features.colors.infrastructure.ColorsRepository import ColorsRepository


class GetAllColorsUC:
    def __init__(self, repository: ColorsRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_colors()
