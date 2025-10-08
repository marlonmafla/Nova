# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional
# Domain
from app.features.productssizescolors.domain.ProductSizeColor import ProductSizeColor


class ProductsSizesColorsRepository:
    """Repositorio para gestionar combinaciones producto-talla-color usando MongoDB/Beanie"""
    
    async def get_all_async(self) -> List[ProductSizeColor]:
        """Obtiene todas las combinaciones activas"""
        return await ProductSizeColor.find(ProductSizeColor.state == True).to_list()
    
    async def get_by_id_async(self, combination_id: str) -> Optional[ProductSizeColor]:
        """Obtiene una combinación por su ID"""
        try:
            return await ProductSizeColor.get(PydanticObjectId(combination_id))
        except:
            return None
    
    async def get_by_combination_async(self, product_id: str, size_id: str, color_id: str) -> Optional[ProductSizeColor]:
        """Obtiene una combinación específica por producto, talla y color"""
        return await ProductSizeColor.find_one(
            ProductSizeColor.product_id == PydanticObjectId(product_id),
            ProductSizeColor.size_id == PydanticObjectId(size_id),
            ProductSizeColor.color_id == PydanticObjectId(color_id)
        )
    
    async def get_by_product_async(self, product_id: str) -> List[ProductSizeColor]:
        """Obtiene todas las combinaciones de un producto"""
        return await ProductSizeColor.find(
            ProductSizeColor.product_id == PydanticObjectId(product_id),
            ProductSizeColor.state == True
        ).to_list()
    
    async def add_async(self, combination: ProductSizeColor) -> ProductSizeColor:
        """Agrega una nueva combinación"""
        return await combination.insert()
    
    async def update_async(self, combination: ProductSizeColor) -> ProductSizeColor:
        """Actualiza una combinación existente"""
        return await combination.save()
    
    async def add_stock_async(self, combination_id: str, stock_to_add: int) -> Optional[ProductSizeColor]:
        """Agrega stock a una combinación"""
        combination = await self.get_by_id_async(combination_id)
        if combination:
            combination.stock += stock_to_add
            return await combination.save()
        return None
    
    async def remove_stock_async(self, combination_id: str, stock_to_remove: int) -> Optional[ProductSizeColor]:
        """Quita stock de una combinación"""
        combination = await self.get_by_id_async(combination_id)
        if combination and combination.stock >= stock_to_remove:
            combination.stock -= stock_to_remove
            return await combination.save()
        return None
    
    async def delete_async(self, combination_id: str) -> bool:
        """Elimina una combinación (soft delete)"""
        try:
            combination = await self.get_by_id_async(combination_id)
            if combination:
                combination.state = False
                await combination.save()
                return True
            return False
        except:
            return False
