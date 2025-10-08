# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional
# Domain
from app.features.sizes.domain.Size import Size


class SizesRepository:
    """Repositorio para gestionar tallas usando MongoDB/Beanie"""
    
    async def get_all_async(self) -> List[Size]:
        """Obtiene todas las tallas activas"""
        return await Size.find(Size.state == True).to_list()
    
    async def get_by_id_async(self, size_id: str) -> Optional[Size]:
        """Obtiene una talla por su ID"""
        try:
            return await Size.get(PydanticObjectId(size_id))
        except:
            return None
    
    async def get_by_name_async(self, name: str) -> Optional[Size]:
        """Obtiene una talla por su nombre"""
        return await Size.find_one(Size.name == name)
    
    async def add_async(self, size: Size) -> Size:
        """Agrega una nueva talla"""
        return await size.insert()
    
    async def update_async(self, size: Size) -> Size:
        """Actualiza una talla existente"""
        return await size.save()
    
    async def delete_async(self, size_id: str) -> bool:
        """Elimina una talla (soft delete)"""
        try:
            size = await self.get_by_id_async(size_id)
            if size:
                size.state = False
                await size.save()
                return True
            return False
        except:
            return False
