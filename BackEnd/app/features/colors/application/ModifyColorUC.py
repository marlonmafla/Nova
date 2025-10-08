# Repository
from app.features.colors.infrastructure.ColorsRepository import ColorsRepository
# DTOs
from app.features.colors.DTOs.ColorsDTO import ColorsDTO


class ModifyColorUC:
    def __init__(self, repository: ColorsRepository):
        self.repository = repository

    async def execute_async(self, color_code: int, color: ColorsDTO):
        return await self.repository.modify_color(color_code, color)
