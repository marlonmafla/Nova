# FastAPI
from fastapi import APIRouter, HTTPException, status
# Repository
from app.features.sizes.infrastructure.SizesRepository import SizesRepository
# DTOs
from app.features.sizes.DTOs.SizeDTO import SizeCreateDTO, SizeUpdateDTO, SizeResponseDTO
# Domain
from app.features.sizes.domain.Size import Size
# Python
from typing import List


router = APIRouter(prefix="/sizes", tags=["Sizes"])


def get_repository() -> SizesRepository:
    return SizesRepository()


@router.get("/", response_model=List[SizeResponseDTO])
async def get_all_sizes():
    """Obtiene todas las tallas activas.
    En caso de fallo con la base de datos, devuelve lista vacía para no romper el frontend.
    """
    try:
        repository = get_repository()
        sizes = await repository.get_all_async()
        return [SizeResponseDTO(
            id=str(size.id),
            name=size.name,
            description=size.description,
            state=size.state
        ) for size in sizes]
    except Exception:
        # Fallback seguro: retornar lista vacía si hay problemas de conexión/consulta
        return []


@router.get("/{size_id}", response_model=SizeResponseDTO)
async def get_size_by_id(size_id: str):
    """Obtiene una talla por su ID"""
    try:
        repository = get_repository()
        size = await repository.get_by_id_async(size_id)
        if not size:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Talla no encontrada"
            )
        return SizeResponseDTO(
            id=str(size.id),
            name=size.name,
            description=size.description,
            state=size.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener la talla: {str(e)}"
        )


@router.post("/", response_model=SizeResponseDTO, status_code=status.HTTP_201_CREATED)
async def create_size(size_data: SizeCreateDTO):
    """Crea una nueva talla"""
    try:
        repository = get_repository()
        
        # Verificar si ya existe una talla con el mismo nombre
        existing_size = await repository.get_by_name_async(size_data.name)
        if existing_size:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ya existe una talla con ese nombre"
            )
        
        # Crear nueva talla
        new_size = Size(
            name=size_data.name,
            description=size_data.description
        )
        
        created_size = await repository.add_async(new_size)
        return SizeResponseDTO(
            id=str(created_size.id),
            name=created_size.name,
            description=created_size.description,
            state=created_size.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al crear la talla: {str(e)}"
        )


@router.put("/{size_id}", response_model=SizeResponseDTO)
async def update_size(size_id: str, size_data: SizeUpdateDTO):
    """Actualiza una talla existente"""
    try:
        repository = get_repository()
        
        # Verificar que la talla existe
        size = await repository.get_by_id_async(size_id)
        if not size:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Talla no encontrada"
            )
        
        # Verificar nombre único si se está actualizando
        if size_data.name and size_data.name != size.name:
            existing_size = await repository.get_by_name_async(size_data.name)
            if existing_size:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Ya existe una talla con ese nombre"
                )
        
        # Actualizar campos
        if size_data.name is not None:
            size.name = size_data.name
        if size_data.description is not None:
            size.description = size_data.description
        
        updated_size = await repository.update_async(size)
        return SizeResponseDTO(
            id=str(updated_size.id),
            name=updated_size.name,
            description=updated_size.description,
            state=updated_size.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al actualizar la talla: {str(e)}"
        )


@router.delete("/{size_id}")
async def delete_size(size_id: str):
    """Elimina una talla (soft delete)"""
    try:
        repository = get_repository()
        success = await repository.delete_async(size_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Talla no encontrada"
            )
        return {"success": True, "message": "Talla eliminada correctamente"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al eliminar la talla: {str(e)}"
        )
