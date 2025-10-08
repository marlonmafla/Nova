# Repository
from app.features.sizes.infrastructure.SizesRepository import SizesRepository


class DeleteSizeUC:
    def __init__(self, repository: SizesRepository):
        self.repository = repository

    async def execute_async(self, size_code: int):
        return await self.repository.delete_size(size_code)
