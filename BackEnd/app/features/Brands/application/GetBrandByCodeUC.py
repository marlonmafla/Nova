# Repository
from app.features.Brands.infrastructure.BrandsRepository import BrandsRepository


class GetBrandByCodeUC:
    def __init__(self, repository: BrandsRepository):
        self.repository = repository

    async def execute_async(self, brand_code: int):
        return await self.repository.get_brand_by_code(brand_code)
