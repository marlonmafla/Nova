# Repository
from app.features.sizes.infrastructure.SizesRepository import SizesRepository
# DTOs
from app.features.sizes.DTOs.SizesDTO import SizesDTO


class AddSizeUC:
    def __init__(self, repository: SizesRepository):
        self.repository = repository

    async def execute_async(self, size: SizesDTO):
        return await self.repository.add_size(size)
