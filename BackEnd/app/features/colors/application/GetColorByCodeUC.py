# Repository
from app.features.colors.infrastructure.ColorsRepository import ColorsRepository


class GetColorByCodeUC:
    def __init__(self, repository: ColorsRepository):
        self.repository = repository

    async def execute_async(self, color_code: int):
        return await self.repository.get_color_by_code(color_code)
