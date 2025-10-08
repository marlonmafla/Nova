# FastAPI
from fastapi import APIRouter, HTTPException, status, Query, Depends
from typing import List, Optional
from datetime import datetime
# Domain
from app.features.sales.domain.Sale import SaleState, SaleType, PaymentMethod
# DTOs
from app.features.sales.DTOs.SaleDTO import (
    SaleCreateDTO, SaleUpdateDTO, SaleResponseDTO, SaleDetailResponseDTO,
    SaleFilterDTO, SaleStatsDTO
)
# Infrastructure
from app.features.sales.infrastructure.SalesRepository import SalesRepository
from app.features.productssizescolors.infrastructure.ProductsSizesColorsRepository import ProductsSizesColorsRepository
# Use Cases
from app.features.sales.application.GetAllSalesUC import GetAllSalesUC
from app.features.sales.application.GetAllOrdersUC import GetAllOrdersUC
from app.features.sales.application.GetSaleByCodeUC import GetSaleByCodeUC
from app.features.sales.application.AddSaleUC import AddSaleUC
from app.features.sales.application.ChangeStateSaleUC import ChangeStateSaleUC
# Auth
from app.core.auth_middleware import (
    get_current_user, require_staff, require_admin_or_supervisor,
    require_view_sales, require_create_sales, require_sales_management,
    require_reports_access
)
from app.features.auth.domain.User import User


# Router
router = APIRouter(
    prefix="/sales",
    tags=["Sales"]
)

# Repositorios
sales_repository = SalesRepository()
productssizescolors_repository = ProductsSizesColorsRepository()

# Use Cases
get_all_sales_uc = GetAllSalesUC(sales_repository)
get_all_orders_uc = GetAllOrdersUC(sales_repository)
get_sale_by_code_uc = GetSaleByCodeUC(sales_repository)
add_sale_uc = AddSaleUC(sales_repository, productssizescolors_repository)
change_state_uc = ChangeStateSaleUC(sales_repository, productssizescolors_repository)


@router.get("/", response_model=List[SaleResponseDTO])
async def get_all_sales(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas con paginación"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas: {str(e)}"
        )


@router.get("/orders", response_model=List[SaleResponseDTO])
async def get_all_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las órdenes (ventas tipo orden) con paginación"""
    try:
        orders = await get_all_orders_uc.execute_async(skip, limit)
        return orders
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las órdenes: {str(e)}"
        )


@router.get("/completed", response_model=List[SaleResponseDTO])
async def get_completed_sales(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas completadas"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit, estado=SaleState.COMPLETADA)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas completadas: {str(e)}"
        )


@router.get("/pending-deliveries", response_model=List[SaleResponseDTO])
async def get_pending_deliveries(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas pendientes de entrega"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit, estado=SaleState.PENDIENTE_ENTREGA)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas pendientes de entrega: {str(e)}"
        )


@router.get("/stats", response_model=SaleStatsDTO)
async def get_sales_stats(
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_reports_access)
):
    """Obtiene estadísticas de ventas"""
    try:
        stats = await get_all_sales_uc.get_sales_stats()
        return stats
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las estadísticas: {str(e)}"
        )


@router.get("/by-client/{client_id}", response_model=List[SaleResponseDTO])
async def get_sales_by_client(
    client_id: str,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas de un cliente específico"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit, cliente_id=client_id)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas del cliente: {str(e)}"
        )


@router.get("/by-type/{tipo_venta}", response_model=List[SaleResponseDTO])
async def get_sales_by_type(
    tipo_venta: SaleType,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas por tipo"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit, tipo_venta=tipo_venta)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas por tipo: {str(e)}"
        )


@router.get("/by-state/{estado}", response_model=List[SaleResponseDTO])
async def get_sales_by_state(
    estado: SaleState,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas por estado"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit, estado=estado)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas por estado: {str(e)}"
        )


@router.get("/by-payment-method/{metodo_pago}", response_model=List[SaleResponseDTO])
async def get_sales_by_payment_method(
    metodo_pago: PaymentMethod,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene todas las ventas por método de pago"""
    try:
        sales = await get_all_sales_uc.execute_async(skip, limit, metodo_pago=metodo_pago)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener las ventas por método de pago: {str(e)}"
        )


@router.post("/filter", response_model=List[SaleResponseDTO])
async def filter_sales(
    filters: SaleFilterDTO,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, le=100),
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Filtra ventas según criterios específicos"""
    try:
        sales = await get_all_sales_uc.filter_sales(filters, skip, limit)
        return sales
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al filtrar las ventas: {str(e)}"
        )


@router.get("/code/{codigo_venta}", response_model=SaleDetailResponseDTO)
async def get_sale_by_code(
    codigo_venta: str,
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene una venta por su código"""
    try:
        sale = await get_sale_by_code_uc.execute_async(codigo_venta)
        if not sale:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Venta no encontrada"
            )
        return sale
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener la venta: {str(e)}"
        )


@router.get("/{sale_id}", response_model=SaleDetailResponseDTO)
async def get_sale_by_id(
    sale_id: str,
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_view_sales)
):
    """Obtiene una venta por su ID"""
    try:
        sale = await get_sale_by_code_uc.execute_async(sale_id)
        if not sale:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Venta no encontrada"
            )
        return sale
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener la venta: {str(e)}"
        )


@router.post("/", response_model=SaleResponseDTO, status_code=status.HTTP_201_CREATED)
async def create_sale(
    sale_data: SaleCreateDTO,
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_create_sales)
):
    """Crea una nueva venta"""
    try:
        new_sale = await add_sale_uc.execute_async(sale_data)
        return new_sale
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al crear la venta: {str(e)}"
        )


@router.put("/{sale_id}", response_model=SaleResponseDTO)
async def update_sale(
    sale_id: str,
    sale_data: SaleUpdateDTO,
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_sales_management)
):
    """Actualiza una venta existente"""
    try:
        # Verificar que la venta existe
        existing_sale = await get_sale_by_code_uc.execute_async(sale_id)
        if not existing_sale:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Venta no encontrada"
            )
        
        # Actualizar la venta
        updated_sale = await add_sale_uc.update_sale(sale_id, sale_data)
        return updated_sale
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al actualizar la venta: {str(e)}"
        )


@router.patch("/{sale_id}/state", response_model=SaleResponseDTO)
async def change_sale_state(
    sale_id: str,
    new_state: SaleState,
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_sales_management)
):
    """Cambia el estado de una venta"""
    try:
        updated_sale = await change_state_uc.execute_async(sale_id, new_state)
        if not updated_sale:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Venta no encontrada"
            )
        return updated_sale
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al cambiar el estado de la venta: {str(e)}"
        )


@router.delete("/{sale_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_sale(
    sale_id: str,
    current_user: User = Depends(get_current_user),
    _: None = Depends(require_admin_or_supervisor)
):
    """Elimina una venta (solo administradores)"""
    try:
        # Verificar que la venta existe
        existing_sale = await get_sale_by_code_uc.execute_async(sale_id)
        if not existing_sale:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Venta no encontrada"
            )
        
        # Eliminar la venta
        await sales_repository.delete_sale(sale_id)
        return None
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al eliminar la venta: {str(e)}"
        )
