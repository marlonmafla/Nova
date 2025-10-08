# Users repository
from app.features.users.infrastructure.UsersRepository import UsersRepository


class GetUserByIdUC:
    def __init__(self, repository: UsersRepository):
        self.repository = repository

    async def execute_async(self, user_id: int):
        return await self.repository.get_user_by_id(user_id)
