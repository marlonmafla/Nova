# Providers repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository


class GetProviderByIdUC:
    def __init__(self, repository: ProvidersRepository):
        self.repository = repository

    async def execute_async(self, provider_id: int):
        return await self.repository.get_provider_by_id(provider_id)
