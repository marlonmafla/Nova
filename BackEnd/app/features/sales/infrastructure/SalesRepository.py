# Beanie
from beanie import PydanticObjectId
# Python
from typing import List, Optional, Dict, Any
from datetime import datetime
from decimal import Decimal
# Domain
from app.features.sales.domain.Sale import Sale, SaleProduct, SaleState, SaleType, PaymentMethod
# DTOs
from app.features.sales.DTOs.SaleDTO import (
    SaleCreateDTO, SaleUpdateDTO, SaleResponseDTO, SaleDetailResponseDTO, 
    SaleProductResponseDTO, SaleFilterDTO, SaleStatsDTO
)
# External models
from app.features.clients.domain.Client import Client
from app.features.products.domain.Product import Product
from app.features.sizes.domain.Size import Size
from app.features.colors.domain.Color import Color


class SalesRepository:
    """Repositorio para gestionar ventas usando MongoDB/Beanie"""
    
    async def get_all_async(self, skip: int = 0, limit: int = 100, include_details: bool = False) -> List[Sale]:
        """Obtiene todas las ventas activas"""
        query = Sale.find(Sale.state == True).skip(skip).limit(limit)
        return await query.to_list()
    
    async def get_by_id_async(self, sale_id: str) -> Optional[Sale]:
        """Obtiene una venta por su ID"""
        try:
            return await Sale.get(PydanticObjectId(sale_id))
        except:
            return None
    
    async def get_by_codigo_async(self, codigo_venta: str) -> Optional[Sale]:
        """Obtiene una venta por su código"""
        return await Sale.find_one(Sale.codigo_venta == codigo_venta)
    
    async def get_by_client_async(self, client_id: str, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene todas las ventas de un cliente"""
        return await Sale.find(
            Sale.client_id == PydanticObjectId(client_id),
            Sale.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_by_type_async(self, tipo_venta: SaleType, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene ventas por tipo"""
        return await Sale.find(
            Sale.tipo_venta == tipo_venta,
            Sale.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_by_state_async(self, estado: SaleState, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene ventas por estado"""
        return await Sale.find(
            Sale.estado == estado,
            Sale.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_by_payment_method_async(self, metodo_pago: PaymentMethod, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene ventas por método de pago"""
        return await Sale.find(
            Sale.metodo_pago == metodo_pago,
            Sale.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_filtered_async(self, filters: SaleFilterDTO, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene ventas filtradas"""
        query_conditions = [Sale.state == True]
        
        if filters.client_id:
            query_conditions.append(Sale.client_id == PydanticObjectId(filters.client_id))
        
        if filters.tipo_venta:
            query_conditions.append(Sale.tipo_venta == filters.tipo_venta)
        
        if filters.estado:
            query_conditions.append(Sale.estado == filters.estado)
        
        if filters.metodo_pago:
            query_conditions.append(Sale.metodo_pago == filters.metodo_pago)
        
        if filters.fecha_inicio and filters.fecha_fin:
            query_conditions.append(Sale.fecha_venta >= filters.fecha_inicio)
            query_conditions.append(Sale.fecha_venta <= filters.fecha_fin)
        elif filters.fecha_inicio:
            query_conditions.append(Sale.fecha_venta >= filters.fecha_inicio)
        elif filters.fecha_fin:
            query_conditions.append(Sale.fecha_venta <= filters.fecha_fin)
        
        if filters.monto_minimo is not None:
            query_conditions.append(Sale.total >= Decimal(str(filters.monto_minimo)))
        
        if filters.monto_maximo is not None:
            query_conditions.append(Sale.total <= Decimal(str(filters.monto_maximo)))
        
        return await Sale.find(*query_conditions).skip(skip).limit(limit).to_list()
    
    async def get_sales_count_async(self) -> int:
        """Obtiene el conteo total de ventas activas"""
        return await Sale.find(Sale.state == True).count()
    
    async def get_orders_async(self, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene pedidos que aún no están realizados"""
        return await Sale.find(
            Sale.tipo_venta == SaleType.PEDIDO,
            Sale.estado != SaleState.REALIZADA,
            Sale.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_completed_sales_async(self, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene ventas normales y pedidos realizados"""
        return await Sale.find(
            {
                "$or": [
                    {"tipo_venta": SaleType.VENTA},
                    {
                        "$and": [
                            {"tipo_venta": SaleType.PEDIDO},
                            {"estado": SaleState.REALIZADA}
                        ]
                    }
                ],
                "state": True
            }
        ).skip(skip).limit(limit).to_list()
    
    async def get_pending_deliveries_async(self, skip: int = 0, limit: int = 100) -> List[Sale]:
        """Obtiene ventas pendientes de entrega"""
        return await Sale.find(
            Sale.estado.in_([SaleState.PENDIENTE, SaleState.PROCESO]),
            Sale.state == True
        ).skip(skip).limit(limit).to_list()
    
    async def get_sales_by_date_range_async(self, fecha_inicio: datetime, fecha_fin: datetime) -> List[Sale]:
        """Obtiene ventas en un rango de fechas"""
        return await Sale.find(
            Sale.fecha_venta >= fecha_inicio,
            Sale.fecha_venta <= fecha_fin,
            Sale.state == True
        ).to_list()
    
    async def add_async(self, sale_data: SaleCreateDTO, created_by: Optional[str] = None) -> Sale:
        """Agrega una nueva venta"""
        # Generar código de venta
        if sale_data.tipo_venta == SaleType.VENTA:
            codigo = await self.generate_sale_code_async()
        else:
            codigo = await self.generate_order_code_async()
        
        # Obtener información del cliente
        client = await Client.get(PydanticObjectId(sale_data.client_id))
        
        # Calcular totales
        subtotal = Decimal('0')
        for product_data in sale_data.products:
            product_subtotal = (Decimal(str(product_data.unit_price)) * product_data.quantity) - Decimal(str(product_data.discount))
            subtotal += product_subtotal
        
        total = subtotal - Decimal(str(sale_data.descuento_total)) + Decimal(str(sale_data.impuestos))
        cambio = Decimal(str(sale_data.monto_pagado)) - total if sale_data.monto_pagado > 0 else Decimal('0')
        
        # Crear la venta
        sale = Sale(
            codigo_venta=codigo,
            client_id=PydanticObjectId(sale_data.client_id),
            tipo_venta=sale_data.tipo_venta,
            subtotal=subtotal,
            descuento_total=Decimal(str(sale_data.descuento_total)),
            impuestos=Decimal(str(sale_data.impuestos)),
            total=total,
            metodo_pago=sale_data.metodo_pago,
            monto_pagado=Decimal(str(sale_data.monto_pagado)),
            cambio=cambio,
            observaciones=sale_data.observaciones,
            direccion_entrega=sale_data.direccion_entrega,
            telefono_contacto=sale_data.telefono_contacto,
            fecha_entrega_estimada=sale_data.fecha_entrega_estimada,
            client_name=client.nombre if client else None,
            client_email=client.email if client else None,
            client_phone=client.telefono if client else None,
            created_by=PydanticObjectId(created_by) if created_by else None
        )
        
        saved_sale = await sale.insert()
        
        # Crear los productos de la venta
        for product_data in sale_data.products:
            await self._create_sale_product(saved_sale.id, product_data)
        
        return saved_sale
    
    async def _create_sale_product(self, sale_id: PydanticObjectId, product_data) -> SaleProduct:
        """Crea un producto de venta"""
        # Obtener información del producto
        product = await Product.get(PydanticObjectId(product_data.product_id))
        size = await Size.get(PydanticObjectId(product_data.size_id)) if product_data.size_id else None
        color = await Color.get(PydanticObjectId(product_data.color_id)) if product_data.color_id else None
        
        subtotal = (Decimal(str(product_data.unit_price)) * product_data.quantity) - Decimal(str(product_data.discount))
        
        sale_product = SaleProduct(
            sale_id=sale_id,
            product_id=PydanticObjectId(product_data.product_id),
            size_id=PydanticObjectId(product_data.size_id) if product_data.size_id else None,
            color_id=PydanticObjectId(product_data.color_id) if product_data.color_id else None,
            quantity=product_data.quantity,
            unit_price=Decimal(str(product_data.unit_price)),
            subtotal=subtotal,
            discount=Decimal(str(product_data.discount)),
            product_name=product.nombre if product else "Producto no encontrado",
            product_reference=product.referencia if product else None,
            size_name=size.name if size else None,
            color_name=color.name if color else None
        )
        
        return await sale_product.insert()
    
    async def update_async(self, sale_id: str, sale_data: SaleUpdateDTO, updated_by: Optional[str] = None) -> Optional[Sale]:
        """Actualiza una venta existente"""
        sale = await self.get_by_id_async(sale_id)
        if not sale:
            return None
        
        # Actualizar campos si se proporcionan
        if sale_data.estado is not None:
            sale.estado = sale_data.estado
            if sale_data.estado == SaleState.REALIZADA and not sale.fecha_entrega_real:
                sale.fecha_entrega_real = datetime.now()
        
        if sale_data.metodo_pago is not None:
            sale.metodo_pago = sale_data.metodo_pago
        
        if sale_data.monto_pagado is not None:
            sale.monto_pagado = Decimal(str(sale_data.monto_pagado))
            sale.cambio = sale.monto_pagado - sale.total if sale.monto_pagado > sale.total else Decimal('0')
        
        if sale_data.observaciones is not None:
            sale.observaciones = sale_data.observaciones
        
        if sale_data.direccion_entrega is not None:
            sale.direccion_entrega = sale_data.direccion_entrega
        
        if sale_data.telefono_contacto is not None:
            sale.telefono_contacto = sale_data.telefono_contacto
        
        if sale_data.fecha_entrega_estimada is not None:
            sale.fecha_entrega_estimada = sale_data.fecha_entrega_estimada
        
        if sale_data.fecha_entrega_real is not None:
            sale.fecha_entrega_real = sale_data.fecha_entrega_real
        
        sale.updated_at = datetime.now()
        if updated_by:
            sale.updated_by = PydanticObjectId(updated_by)
        
        return await sale.save()
    
    async def change_state_async(self, sale_id: str, new_state: SaleState, updated_by: Optional[str] = None) -> Optional[Sale]:
        """Cambia el estado de una venta"""
        sale = await self.get_by_id_async(sale_id)
        if not sale:
            return None
        
        sale.estado = new_state
        sale.updated_at = datetime.now()
        
        if new_state == SaleState.REALIZADA and not sale.fecha_entrega_real:
            sale.fecha_entrega_real = datetime.now()
        
        if updated_by:
            sale.updated_by = PydanticObjectId(updated_by)
        
        return await sale.save()
    
    async def delete_async(self, sale_id: str, deleted_by: Optional[str] = None) -> bool:
        """Elimina una venta (soft delete)"""
        try:
            sale = await self.get_by_id_async(sale_id)
            if not sale:
                return False
            
            sale.state = False
            sale.updated_at = datetime.now()
            if deleted_by:
                sale.updated_by = PydanticObjectId(deleted_by)
            
            await sale.save()
            
            # También marcar como inactivos los productos de la venta
            sale_products = await SaleProduct.find(SaleProduct.sale_id == sale.id).to_list()
            for product in sale_products:
                await product.delete()
            
            return True
        except:
            return False
    
    async def get_sale_products_async(self, sale_id: str) -> List[SaleProduct]:
        """Obtiene los productos de una venta"""
        return await SaleProduct.find(SaleProduct.sale_id == PydanticObjectId(sale_id)).to_list()
    
    async def get_sale_stats_async(self) -> SaleStatsDTO:
        """Obtiene estadísticas de ventas"""
        # Contar ventas por tipo
        total_ventas = await Sale.find(Sale.tipo_venta == SaleType.VENTA, Sale.state == True).count()
        total_pedidos = await Sale.find(Sale.tipo_venta == SaleType.PEDIDO, Sale.state == True).count()
        
        # Contar ventas por estado
        ventas_pendientes = await Sale.find(Sale.estado == SaleState.PENDIENTE, Sale.state == True).count()
        ventas_proceso = await Sale.find(Sale.estado == SaleState.PROCESO, Sale.state == True).count()
        ventas_realizadas = await Sale.find(Sale.estado == SaleState.REALIZADA, Sale.state == True).count()
        ventas_canceladas = await Sale.find(Sale.estado == SaleState.CANCELADA, Sale.state == True).count()
        
        # Calcular montos
        ventas_realizadas_list = await Sale.find(Sale.estado == SaleState.REALIZADA, Sale.state == True).to_list()
        monto_total_ventas = sum(float(sale.total) for sale in ventas_realizadas_list)
        monto_promedio_venta = monto_total_ventas / len(ventas_realizadas_list) if ventas_realizadas_list else 0
        
        return SaleStatsDTO(
            total_ventas=total_ventas,
            total_pedidos=total_pedidos,
            ventas_pendientes=ventas_pendientes,
            ventas_proceso=ventas_proceso,
            ventas_realizadas=ventas_realizadas,
            ventas_canceladas=ventas_canceladas,
            monto_total_ventas=monto_total_ventas,
            monto_promedio_venta=monto_promedio_venta
        )
    
    async def generate_sale_code_async(self) -> str:
        """Genera un código único para la venta"""
        current_year = datetime.now().year
        count = await Sale.find(
            Sale.codigo_venta.regex(f"^VTA-{current_year}-")
        ).count()
        return f"VTA-{current_year}-{count + 1:03d}"
    
    async def generate_order_code_async(self) -> str:
        """Genera un código único para el pedido"""
        current_year = datetime.now().year
        count = await Sale.find(
            Sale.codigo_venta.regex(f"^PED-{current_year}-")
        ).count()
        return f"PED-{current_year}-{count + 1:03d}"
    
    async def _sale_to_response_dto(self, sale: Sale, include_products: bool = False) -> SaleResponseDTO:
        """Convierte una venta a DTO de respuesta"""
        if include_products:
            products = await self.get_sale_products_async(str(sale.id))
            product_dtos = [
                SaleProductResponseDTO(
                    id=str(product.id),
                    product_id=str(product.product_id),
                    size_id=str(product.size_id) if product.size_id else None,
                    color_id=str(product.color_id) if product.color_id else None,
                    quantity=product.quantity,
                    unit_price=float(product.unit_price),
                    subtotal=float(product.subtotal),
                    discount=float(product.discount),
                    product_name=product.product_name,
                    product_reference=product.product_reference,
                    size_name=product.size_name,
                    color_name=product.color_name
                )
                for product in products
            ]
            
            return SaleDetailResponseDTO(
                id=str(sale.id),
                codigo_venta=sale.codigo_venta,
                client_id=str(sale.client_id),
                tipo_venta=sale.tipo_venta,
                fecha_venta=sale.fecha_venta,
                estado=sale.estado,
                subtotal=float(sale.subtotal),
                descuento_total=float(sale.descuento_total),
                impuestos=float(sale.impuestos),
                total=float(sale.total),
                metodo_pago=sale.metodo_pago,
                monto_pagado=float(sale.monto_pagado),
                cambio=float(sale.cambio),
                products=product_dtos,
                observaciones=sale.observaciones,
                direccion_entrega=sale.direccion_entrega,
                telefono_contacto=sale.telefono_contacto,
                client_name=sale.client_name,
                client_email=sale.client_email,
                client_phone=sale.client_phone,
                fecha_entrega_estimada=sale.fecha_entrega_estimada,
                fecha_entrega_real=sale.fecha_entrega_real,
                state=sale.state,
                created_at=sale.created_at,
                updated_at=sale.updated_at
            )
        else:
            return SaleResponseDTO(
                id=str(sale.id),
                codigo_venta=sale.codigo_venta,
                client_id=str(sale.client_id),
                tipo_venta=sale.tipo_venta,
                fecha_venta=sale.fecha_venta,
                estado=sale.estado,
                subtotal=float(sale.subtotal),
                descuento_total=float(sale.descuento_total),
                impuestos=float(sale.impuestos),
                total=float(sale.total),
                metodo_pago=sale.metodo_pago,
                monto_pagado=float(sale.monto_pagado),
                cambio=float(sale.cambio),
                observaciones=sale.observaciones,
                direccion_entrega=sale.direccion_entrega,
                telefono_contacto=sale.telefono_contacto,
                client_name=sale.client_name,
                client_email=sale.client_email,
                client_phone=sale.client_phone,
                fecha_entrega_estimada=sale.fecha_entrega_estimada,
                fecha_entrega_real=sale.fecha_entrega_real,
                state=sale.state,
                created_at=sale.created_at,
                updated_at=sale.updated_at
            )
