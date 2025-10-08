# LoginUC.py
from app.features.auth.DTOs import LoginDTO
from app.features.auth.infrastructure.AuthRepository import AuthRepository

class LoginUC:
    def __init__(self, repo: AuthRepository):
        self.repo = repo

    async def execute_async(self, login_data: LoginDTO):
        user = await self.repo.login_user(login_data.correo, login_data.clave)
        if not user:
            raise Exception("Credenciales inválidas")
        return {
            "id_usuario": user.id_usuario,
            "correo": user.correo,
            "estado": user.estado,
            "id_rol": user.id_rol
        }
