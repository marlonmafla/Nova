from app.features.auth.infrastructure.AuthRepository import AuthRepository
from app.features.auth.infrastructure.Email_Service import send_code_email
import random

class RequestResetPasswordUC:
    def __init__(self, repository: AuthRepository):
        self.repository = repository

    async def execute(self, correo: str):
        user = await self.repository.get_user_by_email(correo)
        if not user:
            raise Exception("Usuario no encontrado")

        codigo = str(random.randint(100000, 999999))
        await self.repository.save_code(correo, codigo)
        await send_code_email(correo, codigo)
        return {"mensaje": "Código enviado al correo"}
