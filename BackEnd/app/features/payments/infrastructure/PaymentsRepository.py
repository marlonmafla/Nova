# Python
from datetime import datetime
from typing import Optional, List
# Beanie
from beanie import PydanticObjectId
from beanie.operators import In, RegEx
# Domain
from app.features.payments.domain.Payment import Payment, PaymentState, PaymentMethod
# DTOs
from app.features.payments.DTOs.PaymentDTO import (
    PaymentCreateDTO, 
    PaymentUpdateDTO, 
    PaymentStateUpdateDTO,
    PaymentResponseDTO,
    PaymentSummaryDTO
)
# Exceptions
from app.features.payments.exceptions.PaymentNotFoundException import PaymentNotFoundException
# Shared
from app.shared.exceptions.AppException import AppException


class PaymentsRepository:
    """
    Repositorio para pagos usando MongoDB/Beanie
    """

    async def get_all_async(
        self, 
        skip: int = 0, 
        limit: int = 100,
        search: Optional[str] = None,
        estado: Optional[PaymentState] = None,
        metodo_pago: Optional[PaymentMethod] = None,
        fecha_inicio: Optional[datetime] = None,
        fecha_fin: Optional[datetime] = None
    ) -> List[Payment]:
        """
        Obtiene todos los pagos con filtros opcionales
        """
        try:
            query = Payment.find()
            
            # Aplicar filtros
            if search:
                query = query.find(
                    {"$or": [
                        {"codigo_abono": RegEx(search, "i")},
                        {"codigo_venta": RegEx(search, "i")},
                        {"observaciones": RegEx(search, "i")}
                    ]}
                )
            
            if estado:
                query = query.find(Payment.estado == estado)
            
            if metodo_pago:
                query = query.find(Payment.metodo_pago == metodo_pago)
            
            if fecha_inicio and fecha_fin:
                query = query.find(
                    Payment.fecha_abono >= fecha_inicio,
                    Payment.fecha_abono <= fecha_fin
                )
            elif fecha_inicio:
                query = query.find(Payment.fecha_abono >= fecha_inicio)
            elif fecha_fin:
                query = query.find(Payment.fecha_abono <= fecha_fin)
            
            return await query.sort(-Payment.fecha_abono).skip(skip).limit(limit).to_list()
            
        except Exception as e:
            raise AppException(f"Error al obtener pagos: {str(e)}")

    async def get_by_id_async(self, payment_id: str) -> Payment:
        """
        Obtiene un pago por su ID
        """
        try:
            payment = await Payment.get(PydanticObjectId(payment_id))
            if not payment:
                raise PaymentNotFoundException(f"Pago con ID {payment_id} no encontrado")
            return payment
        except Exception as e:
            if isinstance(e, PaymentNotFoundException):
                raise
            raise AppException(f"Error al obtener pago por ID: {str(e)}")

    async def get_by_codigo_async(self, codigo_abono: str) -> Payment:
        """
        Obtiene un pago por su código de abono
        """
        try:
            payment = await Payment.find_one(Payment.codigo_abono == codigo_abono)
            if not payment:
                raise PaymentNotFoundException(f"Pago con código {codigo_abono} no encontrado")
            return payment
        except Exception as e:
            if isinstance(e, PaymentNotFoundException):
                raise
            raise AppException(f"Error al obtener pago por código: {str(e)}")

    async def get_by_sale_async(self, sale_id: str) -> List[Payment]:
        """
        Obtiene todos los pagos de una venta específica
        """
        try:
            return await Payment.find(
                Payment.sale_id == PydanticObjectId(sale_id)
            ).sort(-Payment.fecha_abono).to_list()
        except Exception as e:
            raise AppException(f"Error al obtener pagos por venta: {str(e)}")

    async def get_by_codigo_venta_async(self, codigo_venta: str) -> List[Payment]:
        """
        Obtiene todos los pagos de una venta por código de venta
        """
        try:
            return await Payment.find(
                Payment.codigo_venta == codigo_venta
            ).sort(-Payment.fecha_abono).to_list()
        except Exception as e:
            raise AppException(f"Error al obtener pagos por código de venta: {str(e)}")

    async def get_payments_count_async(self, codigo_venta: str) -> int:
        """
        Obtiene el número de pagos de una venta
        """
        try:
            return await Payment.find(Payment.codigo_venta == codigo_venta).count()
        except Exception as e:
            raise AppException(f"Error al contar pagos: {str(e)}")

    async def get_payment_summary_async(self, codigo_venta: str, total_venta: float) -> PaymentSummaryDTO:
        """
        Obtiene un resumen de pagos para una venta
        """
        try:
            payments = await self.get_by_codigo_venta_async(codigo_venta)
            
            total_pagos = len(payments)
            monto_total_pagado = sum(p.monto for p in payments if p.estado == PaymentState.COMPLETADO)
            monto_pendiente = max(0, total_venta - monto_total_pagado)
            ultimo_pago = max([p.fecha_abono for p in payments]) if payments else None
            
            return PaymentSummaryDTO(
                codigo_venta=codigo_venta,
                total_pagos=total_pagos,
                monto_total_pagado=monto_total_pagado,
                monto_pendiente=monto_pendiente,
                ultimo_pago=ultimo_pago
            )
        except Exception as e:
            raise AppException(f"Error al obtener resumen de pagos: {str(e)}")

    async def add_async(self, payment_dto: PaymentCreateDTO) -> Payment:
        """
        Agrega un nuevo pago
        """
        try:
            # Generar código único de abono
            codigo_abono = await self._generate_payment_code_async()
            
            payment = Payment(
                codigo_abono=codigo_abono,
                sale_id=PydanticObjectId(payment_dto.sale_id),
                codigo_venta=payment_dto.codigo_venta,
                monto=payment_dto.monto,
                metodo_pago=payment_dto.metodo_pago,
                observaciones=payment_dto.observaciones,
                referencia_transaccion=payment_dto.referencia_transaccion,
                comprobante_url=payment_dto.comprobante_url,
                estado=PaymentState.PENDIENTE,
                created_at=datetime.now(),
                updated_at=datetime.now()
            )
            
            return await payment.insert()
        except Exception as e:
            raise AppException(f"Error al crear pago: {str(e)}")

    async def update_async(self, payment_id: str, payment_dto: PaymentUpdateDTO) -> Payment:
        """
        Actualiza un pago existente
        """
        try:
            payment = await self.get_by_id_async(payment_id)
            
            # Actualizar campos si se proporcionan
            update_data = payment_dto.model_dump(exclude_unset=True)
            if update_data:
                update_data["updated_at"] = datetime.now()
                await payment.update({"$set": update_data})
                await payment.sync()
            
            return payment
        except Exception as e:
            if isinstance(e, PaymentNotFoundException):
                raise
            raise AppException(f"Error al actualizar pago: {str(e)}")

    async def change_state_async(self, payment_id: str, state_dto: PaymentStateUpdateDTO) -> Payment:
        """
        Cambia el estado de un pago
        """
        try:
            payment = await self.get_by_id_async(payment_id)
            
            payment.estado = state_dto.estado
            if state_dto.observaciones:
                payment.observaciones = state_dto.observaciones
            payment.updated_at = datetime.now()
            
            await payment.save()
            return payment
        except Exception as e:
            if isinstance(e, PaymentNotFoundException):
                raise
            raise AppException(f"Error al cambiar estado del pago: {str(e)}")

    async def delete_async(self, payment_id: str) -> bool:
        """
        Elimina un pago (soft delete cambiando estado a cancelado)
        """
        try:
            payment = await self.get_by_id_async(payment_id)
            payment.estado = PaymentState.CANCELADO
            payment.updated_at = datetime.now()
            await payment.save()
            return True
        except Exception as e:
            if isinstance(e, PaymentNotFoundException):
                raise
            raise AppException(f"Error al eliminar pago: {str(e)}")

    async def _generate_payment_code_async(self) -> str:
        """
        Genera un código único para el pago
        """
        try:
            # Obtener el último código de pago del año actual
            current_year = datetime.now().year
            year_prefix = f"PAY-{current_year}-"
            
            last_payment = await Payment.find(
                Payment.codigo_abono.startswith(year_prefix)
            ).sort(-Payment.codigo_abono).first_or_none()
            
            if last_payment:
                # Extraer el número del último código y incrementar
                last_number = int(last_payment.codigo_abono.split('-')[-1])
                new_number = last_number + 1
            else:
                new_number = 1
            
            return f"{year_prefix}{new_number:03d}"
        except Exception as e:
            raise AppException(f"Error al generar código de pago: {str(e)}")
