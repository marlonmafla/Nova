# Repository
from app.features.sizes.infrastructure.SizesRepository import SizesRepository


class GetAllSizesUC:
    def __init__(self, repository: SizesRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_sizes()
