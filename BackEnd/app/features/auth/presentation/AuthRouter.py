# FastAPI
from fastapi import APIRouter, Body, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
# Repository
from app.features.auth.infrastructure.AuthRepository import AuthRepository
# DTOs
from app.features.auth.DTOs.RequestResetDTO import RequestResetDTO
from app.features.auth.DTOs.VerifyCodeDTO import VerifyCodeDTO
from app.features.auth.DTOs.ChangePasswordDTO import ChangePasswordDTO
from app.features.auth.DTOs.LoginDTO import LoginDTO
from app.features.auth.DTOs.RegisterDTO import RegisterDTO
# Core
from app.core.database import get_db
from app.core.auth_middleware import get_current_user
from app.core.settings import settings
from app.context.FashionLabContext import Users


router = APIRouter()

@router.post("/register")
async def register(data: RegisterDTO, db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    result = await repo.register_user(data.username, data.correo, data.clave)
    if not result.get("ok"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=result.get("detail") or "Error al registrar")
    return {"token": result["token"], "username": result["username"]}

@router.post("/request-reset")
async def request_reset(data: RequestResetDTO, db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    codigo = await repo.guardar_codigo(data.correo)
    # En desarrollo, retornamos el código para facilitar pruebas sin proveedor de email
    if settings.DEBUG:
        return {"message": "Código enviado al correo", "codigo": str(codigo)}
    return {"message": "Código enviado al correo"}

@router.post("/verify-code")
async def verify_code(data: VerifyCodeDTO, db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    valid = await repo.verificar_codigo(data.correo, data.codigo)
    if not valid:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Código inválido o expirado")

    token = repo.generar_token_temporal(data.correo)
    return {"token": token}

@router.post("/change-password")
async def change_password(data: ChangePasswordDTO, db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    correo = repo.verificar_token(data.token)
    if not correo:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Token inválido o expirado")

    ok = await repo.cambiar_clave(correo, data.nueva_clave)
    if not ok:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    return {"message": "Contraseña actualizada correctamente"}

@router.post("/login")
async def login(data: LoginDTO, db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    result = await repo.login_user(data.correo, data.clave)
    if not result:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciales inválidas")
    return result

@router.get("/profile")
async def perfil_usuario(correo: str = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    # Obtener username real desde la BD para mostrar en la landing
    repo = AuthRepository(db)
    user_result = await db.execute(select(Users).where(Users.correo == correo))
    user = user_result.scalars().first()
    nombre = user.username if user else correo
    return {"mensaje": f"Sesión iniciada, Bienvenido Señor@ {nombre}", "username": nombre, "correo": correo}

@router.get("/listar-codigos", summary="Listar todos los códigos de recuperación")
async def listar_codigos(db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    codigos = await repo.obtener_todos_los_codigos()
    return {"codigos": codigos}

@router.delete("/eliminar-todos-los-codigos", status_code=200)
async def eliminar_codigos(
    db: AsyncSession = Depends(get_db),
):
    await db.execute(delete(RecoveryCodes))
    await db.commit()
    return {"detail": "Todos los códigos han sido eliminados"}


