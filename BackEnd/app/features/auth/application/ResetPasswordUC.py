class ChangePasswordUC:
    def __init__(self, repo):
        self.repo = repo

    async def execute(self, token, nueva_clave):
        correo = self.repo.verificar_token(token)
        if correo:
            return await self.repo.cambiar_clave(correo, nueva_clave)
        return False
