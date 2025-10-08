# DTOs
from app.features.Brands.DTOs.BrandsDTO import BrandsDTO
# Domain
from app.features.Brands.domain.BrandsModel import BrandsModel
from app.features.Brands.domain.Brand import Brand


class BrandsRepository:
    def __init__(self):
        pass

    async def _to_model(self, brand: Brand) -> BrandsModel:
        return BrandsModel.model_validate({
            "codigo_marcas": brand.codigo_marcas,
            "nombre": brand.nombre,
        })

    async def _next_code(self) -> int:
        """Genera el siguiente código incremental basado en el máximo existente."""
        brands = await Brand.find_all().to_list()
        if not brands:
            return 1
        return max(b.codigo_marcas for b in brands) + 1

    async def get_all_brands(self) -> list[BrandsModel]:
        brands_list = await Brand.find_all().to_list()
        return [await self._to_model(brand) for brand in brands_list]

    async def get_brand_by_code(self, brand_code: int):
        brand = await Brand.find_one(Brand.codigo_marcas == brand_code)
        return await self._to_model(brand) if brand else None

    async def add_brand(self, brand: BrandsDTO) -> BrandsModel:
        codigo = brand.codigo_marcas if getattr(brand, 'codigo_marcas', None) else await self._next_code()
        new_brand = Brand(codigo_marcas=int(codigo), nombre=brand.nombre)
        await new_brand.insert()
        return await self._to_model(new_brand)

    async def modify_brand(self, brand_code: int, brand: BrandsDTO) -> BrandsModel:
        existing = await Brand.find_one(Brand.codigo_marcas == brand_code)
        if not existing:
            raise Exception("Marca no encontrada")

        if getattr(brand, 'nombre', None):
            existing.nombre = brand.nombre
        await existing.save()
        return await self._to_model(existing)

    async def delete_brand(self, brand_code: int):
        existing = await Brand.find_one(Brand.codigo_marcas == brand_code)
        if not existing:
            raise Exception("Marca no encontrada")
        await existing.delete()
        return await self._to_model(existing)

    async def change_state_brand(self, brand_code: int, new_state: bool):
        existing = await Brand.find_one(Brand.codigo_marcas == brand_code)
        if not existing:
            raise Exception("Marca no encontrada")
        existing.estado = new_state
        await existing.save()
        return await self._to_model(existing)
