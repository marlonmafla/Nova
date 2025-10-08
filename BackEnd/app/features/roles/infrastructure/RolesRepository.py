# SQLAlchemy
# from sqlalchemy.ext.asyncio import AsyncSession
# from sqlalchemy import delete, select
# from sqlalchemy.orm import selectinload
import datetime 
# Context
# from app.context.FashionLabContext import Roles, RolesPermissions
# DTOs
from app.features.roles.DTOs.GetRolesDTO import GetRolesDTO
from app.features.roles.DTOs.SendRolesDTO import SendRolesDTO
# Models
from app.features.roles.domain.RolesModel import RolesModel
from app.features.roles.domain.RolesPermissionsModel import RolesPermissionsModel
# Beanie
from app.features.roles.domain.Role import Role


class RolesRepository:
    def __init__(self):
        pass

    async def get_all_roles(self) -> list[GetRolesDTO]:
        roles_list = await Role.find_all().to_list()
        return [GetRolesDTO.model_validate(rol.model_dump()) for rol in roles_list]

    async def get_roles_by_id(self, id_rol: str):
        role = await Role.get(id_rol)
        return role
    

    async def add_roles(self, roles_dto: SendRolesDTO) -> RolesModel:
        new_role = Role(
            nombre=roles_dto.nombre,
            descripcion=roles_dto.descripcion,
            estado=roles_dto.estado,
            createat=roles_dto.createat,
            updateat=roles_dto.updateat
        )

        await new_role.insert()
        return RolesModel.model_validate(new_role.model_dump())

    async def delete_roles(self, id_rol: str) -> bool:
        role = await Role.get(id_rol)
        if role is None:
            return False
        
        await role.delete()
        return True

    async def modify_roles(self, id_rol: str, roles_dto: SendRolesDTO) -> RolesModel:
        role = await Role.get(id_rol)
        if not role:
            raise Exception("Rol no encontrado")

        # Actualizar campos
        role.nombre = roles_dto.nombre
        role.descripcion = roles_dto.descripcion
        role.estado = roles_dto.estado
        role.updateat = roles_dto.updateat

        await role.save()
        return RolesModel.model_validate(role.model_dump())



        
        