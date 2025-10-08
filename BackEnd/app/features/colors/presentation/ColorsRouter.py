# FastAPI
from fastapi import APIRouter, HTTPException, status
# Repository
from app.features.colors.infrastructure.ColorsRepository import ColorsRepository
# DTOs
from app.features.colors.DTOs.ColorDTO import ColorCreateDTO, ColorUpdateDTO, ColorResponseDTO
# Domain
from app.features.colors.domain.Color import Color
# Python
from typing import List


# No establecemos prefix aquí; se monta en main.py con 
router = APIRouter(tags=["Colors"])


def get_repository() -> ColorsRepository:
    return ColorsRepository()


@router.get("/", response_model=List[ColorResponseDTO])
async def get_all_colors():
    """Obtiene todos los colores activos"""
    try:
        repository = get_repository()
        colors = await repository.get_all_async()
        return [ColorResponseDTO(
            id=str(color.id),
            name=color.name,
            hex_code=color.hex_code,
            description=color.description,
            state=color.state
        ) for color in colors]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener los colores: {str(e)}"
        )


@router.get("/{color_id}", response_model=ColorResponseDTO)
async def get_color_by_id(color_id: str):
    """Obtiene un color por su ID"""
    try:
        repository = get_repository()
        color = await repository.get_by_id_async(color_id)
        if not color:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Color no encontrado"
            )
        return ColorResponseDTO(
            id=str(color.id),
            name=color.name,
            hex_code=color.hex_code,
            description=color.description,
            state=color.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener el color: {str(e)}"
        )


@router.post("/", response_model=ColorResponseDTO, status_code=status.HTTP_201_CREATED)
async def create_color(color_data: ColorCreateDTO):
    """Crea un nuevo color"""
    try:
        repository = get_repository()
        
        # Verificar si ya existe un color con el mismo nombre
        existing_color = await repository.get_by_name_async(color_data.name)
        if existing_color:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ya existe un color con ese nombre"
            )
        
        # Crear nuevo color
        new_color = Color(
            name=color_data.name,
            hex_code=color_data.hex_code,
            description=color_data.description
        )
        
        created_color = await repository.add_async(new_color)
        return ColorResponseDTO(
            id=str(created_color.id),
            name=created_color.name,
            hex_code=created_color.hex_code,
            description=created_color.description,
            state=created_color.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al crear el color: {str(e)}"
        )


@router.put("/{color_id}", response_model=ColorResponseDTO)
async def update_color(color_id: str, color_data: ColorUpdateDTO):
    """Actualiza un color existente"""
    try:
        repository = get_repository()
        
        # Verificar que el color existe
        color = await repository.get_by_id_async(color_id)
        if not color:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Color no encontrado"
            )
        
        # Verificar nombre único si se está actualizando
        if color_data.name and color_data.name != color.name:
            existing_color = await repository.get_by_name_async(color_data.name)
            if existing_color:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Ya existe un color con ese nombre"
                )
        
        # Actualizar campos
        if color_data.name is not None:
            color.name = color_data.name
        if color_data.hex_code is not None:
            color.hex_code = color_data.hex_code
        if color_data.description is not None:
            color.description = color_data.description
        
        updated_color = await repository.update_async(color)
        return ColorResponseDTO(
            id=str(updated_color.id),
            name=updated_color.name,
            hex_code=updated_color.hex_code,
            description=updated_color.description,
            state=updated_color.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al actualizar el color: {str(e)}"
        )


@router.delete("/{color_id}")
async def delete_color(color_id: str):
    """Elimina un color (soft delete)"""
    try:
        repository = get_repository()
        success = await repository.delete_async(color_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Color no encontrado"
            )
        return {"success": True, "message": "Color eliminado correctamente"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al eliminar el color: {str(e)}"
        )
