# Providers repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository


class DeleteProviderUC:
    def __init__(self, repository: ProvidersRepository):
        self.repository = repository

    async def execute_async(self, provider_id: int):
        return await self.repository.delete_provider(provider_id)
