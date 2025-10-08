# FastAPI
from fastapi import APIRouter, HTTPException, status
# Repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository
# DTOs
from app.features.providers.DTOs.ProviderDTO import ProviderCreateDTO, ProviderUpdateDTO, ProviderResponseDTO
# Domain
from app.features.providers.domain.Provider import Provider
# Python
from typing import List


router = APIRouter(prefix="/providers", tags=["Providers"])


def get_repository() -> ProvidersRepository:
    return ProvidersRepository()


@router.get("/", response_model=List[ProviderResponseDTO])
async def get_all_providers():
    """Obtiene todos los proveedores activos"""
    try:
        repository = get_repository()
        providers = await repository.get_all_async()
        return [ProviderResponseDTO(
            id=str(provider.id),
            razon_social=provider.razon_social,
            documento=provider.documento,
            correo=provider.correo,
            telefono=provider.telefono,
            direccion=provider.direccion,
            state=provider.state
        ) for provider in providers]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener los proveedores: {str(e)}"
        )


@router.get("/{provider_id}", response_model=ProviderResponseDTO)
async def get_provider_by_id(provider_id: str):
    """Obtiene un proveedor por su ID"""
    try:
        repository = get_repository()
        provider = await repository.get_by_id_async(provider_id)
        if not provider:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Proveedor no encontrado"
            )
        return ProviderResponseDTO(
            id=str(provider.id),
            razon_social=provider.razon_social,
            documento=provider.documento,
            correo=provider.correo,
            telefono=provider.telefono,
            direccion=provider.direccion,
            state=provider.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al obtener el proveedor: {str(e)}"
        )


@router.post("/", response_model=ProviderResponseDTO, status_code=status.HTTP_201_CREATED)
async def create_provider(provider_data: ProviderCreateDTO):
    """Crea un nuevo proveedor"""
    try:
        repository = get_repository()
        
        # Verificar si ya existe un proveedor con el mismo documento
        existing_provider = await repository.get_by_documento_async(provider_data.documento)
        if existing_provider:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ya existe un proveedor con ese documento"
            )
        
        # Verificar si ya existe un proveedor con el mismo correo
        existing_email = await repository.get_by_correo_async(provider_data.correo)
        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ya existe un proveedor con ese correo electrónico"
            )
        
        # Crear nuevo proveedor
        new_provider = Provider(
            razon_social=provider_data.razon_social,
            documento=provider_data.documento,
            correo=provider_data.correo,
            telefono=provider_data.telefono,
            direccion=provider_data.direccion
        )
        
        created_provider = await repository.add_async(new_provider)
        return ProviderResponseDTO(
            id=str(created_provider.id),
            razon_social=created_provider.razon_social,
            documento=created_provider.documento,
            correo=created_provider.correo,
            telefono=created_provider.telefono,
            direccion=created_provider.direccion,
            state=created_provider.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al crear el proveedor: {str(e)}"
        )


@router.put("/{provider_id}", response_model=ProviderResponseDTO)
async def update_provider(provider_id: str, provider_data: ProviderUpdateDTO):
    """Actualiza un proveedor existente"""
    try:
        repository = get_repository()
        
        # Verificar que el proveedor existe
        provider = await repository.get_by_id_async(provider_id)
        if not provider:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Proveedor no encontrado"
            )
        
        # Verificar documento único si se está actualizando
        if provider_data.documento and provider_data.documento != provider.documento:
            existing_provider = await repository.get_by_documento_async(provider_data.documento)
            if existing_provider:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Ya existe un proveedor con ese documento"
                )
        
        # Verificar correo único si se está actualizando
        if provider_data.correo and provider_data.correo != provider.correo:
            existing_email = await repository.get_by_correo_async(provider_data.correo)
            if existing_email:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Ya existe un proveedor con ese correo electrónico"
                )
        
        # Actualizar campos
        if provider_data.razon_social is not None:
            provider.razon_social = provider_data.razon_social
        if provider_data.documento is not None:
            provider.documento = provider_data.documento
        if provider_data.correo is not None:
            provider.correo = provider_data.correo
        if provider_data.telefono is not None:
            provider.telefono = provider_data.telefono
        if provider_data.direccion is not None:
            provider.direccion = provider_data.direccion
        
        updated_provider = await repository.update_async(provider)
        return ProviderResponseDTO(
            id=str(updated_provider.id),
            razon_social=updated_provider.razon_social,
            documento=updated_provider.documento,
            correo=updated_provider.correo,
            telefono=updated_provider.telefono,
            direccion=updated_provider.direccion,
            state=updated_provider.state
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al actualizar el proveedor: {str(e)}"
        )


@router.delete("/{provider_id}")
async def delete_provider(provider_id: str):
    """Elimina un proveedor (soft delete)"""
    try:
        repository = get_repository()
        success = await repository.delete_async(provider_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Proveedor no encontrado"
            )
        return {"success": True, "message": "Proveedor eliminado correctamente"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error al eliminar el proveedor: {str(e)}"
        )
