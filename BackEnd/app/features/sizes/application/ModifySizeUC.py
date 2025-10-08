# Repository
from app.features.sizes.infrastructure.SizesRepository import SizesRepository
# DTOs
from app.features.sizes.DTOs.SizesDTO import SizesDTO


class ModifySizeUC:
    def __init__(self, repository: SizesRepository):
        self.repository = repository

    async def execute_async(self, size_code: int, size: SizesDTO):
        return await self.repository.modify_size(size_code, size)
