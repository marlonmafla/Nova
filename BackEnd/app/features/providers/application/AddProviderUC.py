# Providers repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository
# Providers DTO
from app.features.providers.DTOs.SendProvidersDTO import SendProvidersDTO


class AddProviderUC:
    def __init__(self, repository: ProvidersRepository):
        self.repository = repository

    async def execute_async(self, provider: SendProvidersDTO):
        return await self.repository.add_provider(provider)
