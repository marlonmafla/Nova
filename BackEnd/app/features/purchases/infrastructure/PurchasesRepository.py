# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional
# Domain
from app.features.purchases.domain.Purchase import Purchase, PurchaseProduct


class PurchasesRepository:
    """Repositorio para gestionar compras usando MongoDB/Beanie"""
    
    async def get_all_async(self) -> List[Purchase]:
        """Obtiene todas las compras activas"""
        return await Purchase.find(Purchase.state == True).to_list()
    
    async def get_by_id_async(self, purchase_id: str) -> Optional[Purchase]:
        """Obtiene una compra por su ID"""
        try:
            return await Purchase.get(PydanticObjectId(purchase_id))
        except:
            return None
    
    async def get_by_codigo_async(self, codigo_compra: str) -> Optional[Purchase]:
        """Obtiene una compra por su código"""
        return await Purchase.find_one(Purchase.codigo_compra == codigo_compra)
    
    async def get_by_provider_async(self, provider_id: str) -> List[Purchase]:
        """Obtiene todas las compras de un proveedor"""
        return await Purchase.find(
            Purchase.provider_id == PydanticObjectId(provider_id),
            Purchase.state == True
        ).to_list()
    
    async def add_async(self, purchase: Purchase) -> Purchase:
        """Agrega una nueva compra"""
        return await purchase.insert()
    
    async def update_async(self, purchase: Purchase) -> Purchase:
        """Actualiza una compra existente"""
        return await purchase.save()
    
    async def delete_async(self, purchase_id: str) -> bool:
        """Elimina una compra (soft delete)"""
        try:
            purchase = await self.get_by_id_async(purchase_id)
            if purchase:
                purchase.state = False
                await purchase.save()
                return True
            return False
        except:
            return False
