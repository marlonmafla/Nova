# Roles repository
from app.features.roles.infrastructure.RolesRepository import RolesRepository
# DTO
from app.features.roles.DTOs.SendRolesDTO import SendRolesDTO
# Shared
from app.shared.utils.FormatDateTime import format_date_time


class ModifyRolesUC:
    def __init__(self, repository: RolesRepository):
        self.repository = repository

    async def execute_async(self, id_rol: int, roles_dto: SendRolesDTO):
        roles_dto.createat = format_date_time(roles_dto.createat)
        roles_dto.updateat = format_date_time(roles_dto.updateat)

        return await self.repository.modify_roles(id_rol, roles_dto)
