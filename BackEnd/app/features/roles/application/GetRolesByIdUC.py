# Roles repository
from app.features.roles.infrastructure.RolesRepository import RolesRepository


class GetRolesByIdUC:
    def __init__(self, repository: RolesRepository):
        self.repository = repository

    async def execute_async(self, id_rol: int):
        return await self.repository.get_roles_by_id(id_rol)
