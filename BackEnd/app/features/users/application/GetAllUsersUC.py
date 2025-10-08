# Users repository
from app.features.users.infrastructure.UsersRepository import UsersRepository


class GetAllUsersUC:
    def __init__(self, repository: UsersRepository):
        self.repository = repository

    async def execute_async(self, page_index: int, page_size: int):
        return await self.repository.get_all_users(page_index, page_size)
