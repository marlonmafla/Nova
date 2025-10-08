# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional
# Domain
from app.features.providers.domain.Provider import Provider


class ProvidersRepository:
    """Repositorio para gestionar proveedores usando MongoDB/Beanie"""
    
    async def get_all_async(self) -> List[Provider]:
        """Obtiene todos los proveedores activos"""
        return await Provider.find(Provider.state == True).to_list()
    
    async def get_by_id_async(self, provider_id: str) -> Optional[Provider]:
        """Obtiene un proveedor por su ID"""
        try:
            return await Provider.get(PydanticObjectId(provider_id))
        except:
            return None
    
    async def get_by_documento_async(self, documento: str) -> Optional[Provider]:
        """Obtiene un proveedor por su documento"""
        return await Provider.find_one(Provider.documento == documento)
    
    async def get_by_correo_async(self, correo: str) -> Optional[Provider]:
        """Obtiene un proveedor por su correo"""
        return await Provider.find_one(Provider.correo == correo)
    
    async def add_async(self, provider: Provider) -> Provider:
        """Agrega un nuevo proveedor"""
        return await provider.insert()
    
    async def update_async(self, provider: Provider) -> Provider:
        """Actualiza un proveedor existente"""
        return await provider.save()
    
    async def delete_async(self, provider_id: str) -> bool:
        """Elimina un proveedor (soft delete)"""
        try:
            provider = await self.get_by_id_async(provider_id)
            if provider:
                provider.state = False
                await provider.save()
                return True
            return False
        except:
            return False
