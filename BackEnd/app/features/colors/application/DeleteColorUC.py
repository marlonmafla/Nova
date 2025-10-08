# Repository
from app.features.colors.infrastructure.ColorsRepository import ColorsRepository


class DeleteColorUC:
    def __init__(self, repository: ColorsRepository):
        self.repository = repository

    async def execute_async(self, color_code: int):
        return await self.repository.delete_color(color_code)
