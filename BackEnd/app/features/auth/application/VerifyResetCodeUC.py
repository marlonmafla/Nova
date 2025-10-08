class VerifyResetCodeUC:
    def __init__(self, repo):
        self.repo = repo

    async def execute(self, correo, codigo):  
        if await self.repo.verificar_codigo(correo, codigo): 
            return self.repo.generar_token_temporal(correo)
        return None

