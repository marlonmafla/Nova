# Repository
from app.features.Brands.infrastructure.BrandsRepository import BrandsRepository


class DeleteBrandUC:
    def __init__(self, repository: BrandsRepository):
        self.repository = repository

    async def execute_async(self, brand_code: int):
        return await self.repository.delete_brand(brand_code)
