# Repository
from app.features.sizes.infrastructure.SizesRepository import SizesRepository


class GetSizeByCodeUC:
    def __init__(self, repository: SizesRepository):
        self.repository = repository

    async def execute_async(self, size_code: int):
        return await self.repository.get_size_by_code(size_code)
