# FastAPI
from fastapi import APIRouter, Body, Query, HTTPException, status, Depends
from typing import Optional, List
# Repository
from app.features.products.infrastructure.ProductsRepository import ProductsRepository
# DTOs
from app.features.products.DTOs.ProductsDTO import (
    ProductsDTO, ProductCreateDTO, ProductUpdateDTO, ProductResponseDTO, ProductStockUpdateDTO
)
# Auth
from app.core.auth_middleware import (
    get_current_user, require_staff, 
    require_view_products, require_create_products, require_product_management
)
from app.features.auth.domain.User import User

router = APIRouter()


def get_repository() -> ProductsRepository:
    return ProductsRepository()


@router.get("/public", response_model=List[ProductResponseDTO])
async def get_all_products_public(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000)
):
    """Obtiene todos los productos sin autenticación (para testing)"""
    try:
        repository = get_repository()
        products = await repository.get_all_products(include_details=True)
        # Aplicar paginación manualmente
        return products[skip:skip + limit]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener los productos: {str(e)}"
        )


@router.get("/", response_model=List[ProductResponseDTO])
async def get_all_products(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(require_view_products())
):
    """Obtiene todos los productos con paginación"""
    try:
        repository = get_repository()
        products = await repository.get_all_products(include_details=True)
        # Aplicar paginación manualmente
        return products[skip:skip + limit]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener los productos: {str(e)}"
        )


@router.get("/{product_id}", response_model=ProductResponseDTO)
async def get_product_by_id(
    product_id: str,
    current_user: User = Depends(require_view_products())
):
    """Obtiene un producto por su ID"""
    try:
        repository = get_repository()
        product = await repository.get_by_id_async(product_id)
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Producto no encontrado"
            )
        return product
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener el producto: {str(e)}"
        )


@router.get("/category/{category_id}", response_model=List[ProductResponseDTO])
async def get_products_by_category(
    category_id: str,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(require_view_products())
):
    """Obtiene productos por categoría"""
    try:
        repository = get_repository()
        products = await repository.get_by_category_async(category_id, skip=skip, limit=limit)
        return products
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener productos por categoría: {str(e)}"
        )


@router.get("/brand/{brand_id}", response_model=List[ProductResponseDTO])
async def get_products_by_brand(
    brand_id: str,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(require_view_products())
):
    """Obtiene productos por marca"""
    try:
        repository = get_repository()
        products = await repository.get_by_brand_async(brand_id, skip=skip, limit=limit)
        return products
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener productos por marca: {str(e)}"
        )


@router.get("/search/", response_model=List[ProductResponseDTO])
async def search_products(
    q: str = Query(..., min_length=1),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(require_view_products())
):
    """Busca productos por nombre o descripción"""
    try:
        repository = get_repository()
        products = await repository.search_async(q, skip=skip, limit=limit)
        return products
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al buscar productos: {str(e)}"
        )


@router.get("/stock/low", response_model=List[ProductResponseDTO])
async def get_low_stock_products(
    current_user: User = Depends(require_view_products())
):
    """Obtiene productos con stock bajo"""
    try:
        repository = get_repository()
        products = await repository.get_low_stock_async()
        return products
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener productos con stock bajo: {str(e)}"
        )


@router.post("/", response_model=ProductResponseDTO, status_code=status.HTTP_201_CREATED)
async def create_product(
    product_data: ProductCreateDTO,
    current_user: User = Depends(require_create_products())
):
    """Crea un nuevo producto"""
    try:
        repository = get_repository()
        new_product = await repository.add_async(product_data)
        return new_product
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al crear el producto: {str(e)}"
        )


@router.put("/{product_id}", response_model=ProductResponseDTO)
async def update_product(
    product_id: str,
    product_data: ProductUpdateDTO,
    current_user: User = Depends(require_product_management())
):
    """Actualiza un producto existente"""
    try:
        repository = get_repository()
        updated_product = await repository.update_async(product_id, product_data)
        if not updated_product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Producto no encontrado"
            )
        return updated_product
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al actualizar el producto: {str(e)}"
        )


@router.patch("/{product_id}/state", response_model=ProductResponseDTO)
async def change_product_state(
    product_id: str,
    new_state: bool,
    current_user: User = Depends(require_product_management())
):
    """Cambia el estado de un producto"""
    try:
        repository = get_repository()
        updated_product = await repository.change_state_async(product_id, new_state)
        if not updated_product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Producto no encontrado"
            )
        return updated_product
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al cambiar el estado del producto: {str(e)}"
        )


@router.patch("/{product_id}/stock", response_model=ProductResponseDTO)
async def update_product_stock(
    product_id: str,
    stock_data: ProductStockUpdateDTO,
    current_user: User = Depends(require_product_management())
):
    """Actualiza el stock de un producto"""
    try:
        repository = get_repository()
        updated_product = await repository.update_stock_async(product_id, stock_data.stock_actual)
        if not updated_product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Producto no encontrado"
            )
        return updated_product
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al actualizar el stock del producto: {str(e)}"
        )


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(
    product_id: str,
    current_user: User = Depends(require_product_management())
):
    """Elimina un producto"""
    try:
        repository = get_repository()
        success = await repository.delete_async(product_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Producto no encontrado"
            )
        return None
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al eliminar el producto: {str(e)}"
        )
