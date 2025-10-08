# Python
from datetime import datetime
from typing import List, Optional
# Beanie
from beanie import PydanticObjectId
# Domain
from app.features.refunds.domain.Refund import Refund, RefundState
# DTOs
from app.features.refunds.DTOs.RefundDTO import RefundCreateDTO, RefundUpdateDTO, RefundSummaryDTO


class RefundsRepository:
    """
    Repositorio para manejar operaciones CRUD de devoluciones usando MongoDB/Beanie
    """

    async def get_all_async(self, skip: int = 0, limit: int = 100) -> List[Refund]:
        """
        Obtiene todas las devoluciones con paginación
        """
        return await Refund.find_all().skip(skip).limit(limit).to_list()

    async def get_by_id_async(self, refund_id: str) -> Optional[Refund]:
        """
        Obtiene una devolución por su ID
        """
        try:
            return await Refund.get(PydanticObjectId(refund_id))
        except:
            return None

    async def get_by_codigo_async(self, codigo_devolucion: str) -> Optional[Refund]:
        """
        Obtiene una devolución por su código
        """
        return await Refund.find_one(Refund.codigo_devolucion == codigo_devolucion)

    async def get_by_codigo_venta_async(self, codigo_venta: str) -> List[Refund]:
        """
        Obtiene todas las devoluciones de una venta específica
        """
        return await Refund.find(Refund.codigo_venta == codigo_venta).to_list()

    async def get_by_state_async(self, estado: RefundState, skip: int = 0, limit: int = 100) -> List[Refund]:
        """
        Obtiene devoluciones por estado
        """
        return await Refund.find(Refund.estado == estado).skip(skip).limit(limit).to_list()

    async def get_refunds_count_async(self) -> int:
        """
        Obtiene el total de devoluciones
        """
        return await Refund.count()

    async def get_refund_summary_async(self, codigo_venta: str) -> Optional[RefundSummaryDTO]:
        """
        Obtiene un resumen de devoluciones para una venta específica
        """
        refunds = await self.get_by_codigo_venta_async(codigo_venta)
        
        if not refunds:
            return None
        
        total_devoluciones = len(refunds)
        monto_total_devuelto = sum(refund.total for refund in refunds)
        ultima_devolucion = max(refund.fecha_devolucion for refund in refunds) if refunds else None
        
        return RefundSummaryDTO(
            codigo_venta=codigo_venta,
            total_devoluciones=total_devoluciones,
            monto_total_devuelto=monto_total_devuelto,
            ultima_devolucion=ultima_devolucion
        )

    async def add_async(self, refund_data: RefundCreateDTO, created_by: Optional[str] = None) -> Refund:
        """
        Crea una nueva devolución
        """
        # Calcular el total basado en los productos
        total = sum(product.subtotal for product in refund_data.devolucion_productos)
        
        # Generar código de devolución
        codigo_devolucion = await self._generate_refund_code_async()
        
        new_refund = Refund(
            codigo_devolucion=codigo_devolucion,
            codigo_venta=refund_data.codigo_venta,
            total=total,
            devolucion_productos=refund_data.devolucion_productos,
            motivo_general=refund_data.motivo_general,
            observaciones=refund_data.observaciones,
            created_by=created_by,
            updated_by=created_by
        )
        
        await new_refund.insert()
        return new_refund

    async def update_async(self, refund_id: str, refund_data: RefundUpdateDTO, updated_by: Optional[str] = None) -> Optional[Refund]:
        """
        Actualiza una devolución existente
        """
        refund = await self.get_by_id_async(refund_id)
        if not refund:
            return None
        
        update_data = refund_data.model_dump(exclude_unset=True)
        if update_data:
            update_data["updated_at"] = datetime.now()
            update_data["updated_by"] = updated_by
            
            await refund.update({"$set": update_data})
            return await self.get_by_id_async(refund_id)
        
        return refund

    async def change_state_async(self, refund_id: str, estado: RefundState, observaciones: Optional[str] = None, updated_by: Optional[str] = None) -> Optional[Refund]:
        """
        Cambia el estado de una devolución
        """
        refund = await self.get_by_id_async(refund_id)
        if not refund:
            return None
        
        update_data = {
            "estado": estado,
            "updated_at": datetime.now(),
            "updated_by": updated_by
        }
        
        if observaciones:
            update_data["observaciones"] = observaciones
        
        await refund.update({"$set": update_data})
        return await self.get_by_id_async(refund_id)

    async def delete_async(self, refund_id: str) -> bool:
        """
        Elimina una devolución (eliminación física)
        """
        refund = await self.get_by_id_async(refund_id)
        if not refund:
            return False
        
        await refund.delete()
        return True

    async def _generate_refund_code_async(self) -> str:
        """
        Genera un código único para la devolución
        """
        count = await self.get_refunds_count_async()
        year = datetime.now().year
        return f"DEV-{year}-{count + 1:03d}"
