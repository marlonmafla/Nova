# Repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository


class GetProvidersCounterUC:
    def __init__(self, repository: ProvidersRepository):
        self.repository = repository

    async def execute_async(self):
        return await self.repository.get_providers_counter()
