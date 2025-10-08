# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional
# Domain
from app.features.colors.domain.Color import Color


class ColorsRepository:
    """Repositorio para gestionar colores usando MongoDB/Beanie"""
    
    async def get_all_async(self) -> List[Color]:
        """Obtiene todos los colores activos"""
        return await Color.find(Color.state == True).to_list()
    
    async def get_by_id_async(self, color_id: str) -> Optional[Color]:
        """Obtiene un color por su ID"""
        try:
            return await Color.get(PydanticObjectId(color_id))
        except:
            return None
    
    async def get_by_name_async(self, name: str) -> Optional[Color]:
        """Obtiene un color por su nombre"""
        return await Color.find_one(Color.name == name)
    
    async def add_async(self, color: Color) -> Color:
        """Agrega un nuevo color"""
        return await color.insert()
    
    async def update_async(self, color: Color) -> Color:
        """Actualiza un color existente"""
        return await color.save()
    
    async def delete_async(self, color_id: str) -> bool:
        """Elimina un color (soft delete)"""
        try:
            color = await self.get_by_id_async(color_id)
            if color:
                color.state = False
                await color.save()
                return True
            return False
        except:
            return False
