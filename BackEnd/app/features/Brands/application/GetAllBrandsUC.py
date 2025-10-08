# Repository
from app.features.Brands.infrastructure.BrandsRepository import BrandsRepository


class GetAllBrandsUC:
    def __init__(self, repository: BrandsRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_brands()
