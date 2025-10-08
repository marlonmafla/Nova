from app.features.roles.infrastructure.RolesRepository import RolesRepository

class DeleteRolesUC:
    def __init__(self, repository: RolesRepository):
        self.repository = repository

    async def execute_async(self, id_rol: int) -> bool:
        return await self.repository.delete_roles(id_rol)

