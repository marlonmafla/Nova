# Repository
from app.features.Brands.infrastructure.BrandsRepository import BrandsRepository
# DTOs
from app.features.Brands.DTOs.BrandsDTO import BrandsDTO


class AddBrandUC:
    def __init__(self, repository: BrandsRepository):
        self.repository = repository

    async def execute_async(self, brand: BrandsDTO):
        return await self.repository.add_brand(brand)
