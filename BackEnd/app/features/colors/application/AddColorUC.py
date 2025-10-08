# Repository
from app.features.colors.infrastructure.ColorsRepository import ColorsRepository
# DTOs
from app.features.colors.DTOs.ColorsDTO import ColorsDTO


class AddColorUC:
    def __init__(self, repository: ColorsRepository):
        self.repository = repository

    async def execute_async(self, color: ColorsDTO):
        return await self.repository.add_color(color)
