# Python
from typing import Optional
# FastAPI
from fastapi import APIRouter, Body, Depends, Query, HTTPException, status
from typing import List
# Repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository

# Repository
from app.features.clients.infrastructure.ClientsRepository import ClientsRepository
# Application
from app.features.clients.application.GetAllClientsUC import GetAllClientsUC
from app.features.clients.application.GetClientByIdUC import GetClientByIdUC
from app.features.clients.application.AddClientUC import AddClientUC
from app.features.clients.application.ModifyClientUC import ModifyClientUC
from app.features.clients.application.DeleteClientUC import DeleteClientUC
from app.features.clients.application.ChangeStateClientUC import ChangeStateClientUC
# DTO
from app.features.clients.DTOs.SendClientsDTO import SendClientsDTO
# Auth
from app.core.auth_middleware import (
    get_current_user, require_staff,
    require_view_clients, require_create_clients, require_manage_clients
)
from app.features.auth.domain.User import User

router = APIRouter()


def get_repository() -> ClientsRepository:
    return ClientsRepository()


@router.get("/GetAllClients")
@router.get("/", response_model=List[SendClientsDTO])
async def GetAllClients(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: User = Depends(require_view_clients())
):
    """Obtiene todos los clientes con paginación"""
    use_case = GetAllClientsUC(repository)
    return await use_case.execute_async(page_index, page_size)


@router.get("/GetClientById/{client_id}")
@router.get("/{client_id}", response_model=SendClientsDTO)
async def GetClientById(
    client_id: str,
    current_user: User = Depends(require_view_clients())
):
    """Obtiene un cliente por su ID"""
    use_case = GetClientByIdUC(repository)
    return await use_case.execute_async(client_id)


@router.post("/AddClient")
@router.post("/", response_model=SendClientsDTO, status_code=status.HTTP_201_CREATED)
async def AddClient(
    client_data: SendClientsDTO,
    current_user: User = Depends(require_create_clients())
):
    """Crea un nuevo cliente"""
    use_case = AddClientUC(repository)
    return await use_case.execute_async(client)


@router.put("/ModifyClient/{client_id}")
@router.put("/{client_id}", response_model=SendClientsDTO)
async def ModifyClient(
    client_id: str,
    client_data: SendClientsDTO,
    current_user: User = Depends(require_manage_clients())
):
    """Actualiza un cliente existente"""
    use_case = ModifyClientUC(repository)
    return await use_case.execute_async(client_id, client)


@router.delete("/DeleteClient/{client_id}")
@router.delete("/{client_id}", status_code=status.HTTP_204_NO_CONTENT)
async def DeleteClient(
    client_id: str,
    current_user: User = Depends(require_manage_clients())
):
    """Elimina un cliente (soft delete)"""
    use_case = DeleteClientUC(repository)
    return await use_case.execute_async(client_id)


@router.patch("/ChangeStateClient/{client_id}")
@router.patch("/{client_id}/state", response_model=SendClientsDTO)
async def ChangeStateClient(
    client_id: str,
    new_state: bool,
    current_user: User = Depends(require_manage_clients())
):
    """Cambia el estado de un cliente"""
    use_case = ChangeStateClientUC(repository)
    return await use_case.execute_async(client_id, new_state)
