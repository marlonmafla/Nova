# Roles repository
from app.features.roles.infrastructure.RolesRepository import RolesRepository


class GetAllRolesUC:
    def __init__(self, repository: RolesRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_all_roles()
