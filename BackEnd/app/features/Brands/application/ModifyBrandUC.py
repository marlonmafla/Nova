# Repository
from app.features.Brands.infrastructure.BrandsRepository import BrandsRepository
# DTOs
from app.features.Brands.DTOs.BrandsDTO import BrandsDTO


class ModifyBrandUC:
    def __init__(self, repository: BrandsRepository):
        self.repository = repository

    async def execute_async(self, brand_code: int, brand: BrandsDTO):
        return await self.repository.modify_brand(brand_code, brand)
