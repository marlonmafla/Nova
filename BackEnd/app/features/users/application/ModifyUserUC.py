# Users repository
from app.features.users.infrastructure.UsersRepository import UsersRepository
# Users DTO
from app.features.users.DTOs.SendUsersDTO import SendUsersDTO


class ModifyUserUC:
    def __init__(self, repository: UsersRepository):
        self.repository = repository

    async def execute_async(self, user_id: int, user: SendUsersDTO):
        return await self.repository.modify_user(user_id, user)
