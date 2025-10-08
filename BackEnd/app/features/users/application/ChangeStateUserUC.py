# Users repository
from app.features.users.infrastructure.UsersRepository import UsersRepository


class ChangeStateUserUC:
    def __init__(self, repository: UsersRepository):
        self.repository = repository

    async def execute_async(self, user_id: int, new_state: bool):
        return await self.repository.change_state_user(user_id, new_state)
