# FastAPI
from fastapi import APIRouter, status
# Repository
from app.features.roles.infrastructure.RolesRepository import RolesRepository
# Application
from app.features.roles.application.GetAllRolesUC import GetAllRolesUC
from app.features.roles.application.AddRolesUC import AddRolesUC
from app.features.roles.application.GetRolesByIdUC import GetRolesByIdUC
from app.features.roles.application.ModifyRolesUC import ModifyRolesUC
from app.features.roles.application.DeleteRolesUC import DeleteRolesUC
# DTO
from app.features.roles.DTOs.SendRolesDTO import SendRolesDTO

router = APIRouter()

def get_repository() -> RolesRepository:
    return RolesRepository()

@router.get("/GetAllRoles/", status_code=status.HTTP_200_OK)
async def get_all_roles():
    repository = get_repository()
    use_case = GetAllRolesUC(repository)
    return await use_case.execute_async()

@router.get("/GetRolesById/{id_rol}", status_code=status.HTTP_200_OK)
async def get_roles_by_id(id_rol: int):
    repository = get_repository()
    use_case = GetRolesByIdUC(repository)
    return await use_case.execute_async(id_rol)

@router.post("/AddRoles/", status_code=status.HTTP_201_CREATED)
async def add_roles(roles: SendRolesDTO):
    repository = get_repository()
    use_case = AddRolesUC(repository)
    return await use_case.execute_async(roles)

@router.put("/ModifyRoles/{id_rol}", status_code=status.HTTP_200_OK)
async def modify_roles(id_rol: int, roles: SendRolesDTO):
    repository = get_repository()
    use_case = ModifyRolesUC(repository)
    return await use_case.execute_async(id_rol, roles)

@router.delete("/DeleteRoles/{id_rol}")
async def delete_role(id_rol: int):
    repository = get_repository()
    use_case = DeleteRolesUC(repository)
    return await use_case.execute_async(id_rol)
