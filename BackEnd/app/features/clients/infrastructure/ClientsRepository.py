# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional
from datetime import datetime
# Domain
from app.features.clients.domain.Client import Client


class ClientsRepository:
    """Repositorio para gestionar clientes usando MongoDB/Beanie"""
    
    async def get_all_async(self, skip: int = 0, limit: int = 100) -> List[Client]:
        """Obtiene todos los clientes activos"""
        return await Client.find(Client.state == True).skip(skip).limit(limit).to_list()
    
    async def get_by_id_async(self, client_id: str) -> Optional[Client]:
        """Obtiene un cliente por su ID"""
        try:
            return await Client.get(PydanticObjectId(client_id))
        except:
            return None
    
    async def get_by_documento_async(self, documento: str) -> Optional[Client]:
        """Obtiene un cliente por su documento"""
        return await Client.find_one(Client.documento == documento)
    
    async def get_by_correo_async(self, correo: str) -> Optional[Client]:
        """Obtiene un cliente por su correo"""
        return await Client.find_one(Client.correo == correo)
    
    async def search_by_name_async(self, name: str, skip: int = 0, limit: int = 100) -> List[Client]:
        """Busca clientes por nombre"""
        return await Client.find(
            Client.nombre.regex(name, "i"),
            Client.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_clients_count_async(self) -> int:
        """Obtiene el conteo total de clientes activos"""
        return await Client.find(Client.state == True).count()
    
    async def add_async(self, client: Client) -> Client:
        """Agrega un nuevo cliente"""
        return await client.insert()
    
    async def update_async(self, client: Client) -> Client:
        """Actualiza un cliente existente"""
        client.updated_at = datetime.now()
        return await client.save()
    
    async def delete_async(self, client_id: str) -> bool:
        """Elimina un cliente (soft delete)"""
        try:
            client = await self.get_by_id_async(client_id)
            if client:
                client.state = False
                client.updated_at = datetime.now()
                await client.save()
                return True
            return False
        except:
            return False
    
    async def exists_by_documento_async(self, documento: str, exclude_id: Optional[str] = None) -> bool:
        """Verifica si existe un cliente con el documento dado"""
        query = Client.documento == documento
        if exclude_id:
            query = query & (Client.id != PydanticObjectId(exclude_id))
        
        client = await Client.find_one(query)
        return client is not None
    
    async def exists_by_correo_async(self, correo: str, exclude_id: Optional[str] = None) -> bool:
        """Verifica si existe un cliente con el correo dado"""
        query = Client.correo == correo
        if exclude_id:
            query = query & (Client.id != PydanticObjectId(exclude_id))
        
        client = await Client.find_one(query)
        return client is not None
