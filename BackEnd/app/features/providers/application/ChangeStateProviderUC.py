# Providers repository
from app.features.providers.infrastructure.ProvidersRepository import ProvidersRepository

class ChangeStateProviderUC:
    def __init__(self, repository: ProvidersRepository):
        self.repository = repository

    async def execute_async(self, provider_id: int, new_state: bool):
        return await self.repository.change_state_provider(provider_id, new_state)
