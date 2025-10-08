import random
from datetime import datetime, timedelta
from jose import jwt, JWTError, ExpiredSignatureError
from sqlalchemy import select
from passlib.context import CryptContext
from sqlalchemy import delete


from app.core.settings import settings
from app.context.FashionLabContext import Users, RecoveryCodes
from app.features.auth.infrastructure.Email_Service import send_code_email, send_welcome_email
from app.features.users.infrastructure.UsersRepository import UsersRepository
from app.features.users.DTOs.SendUsersDTO import SendUsersDTO

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class AuthRepository:
    def __init__(self, db):
        self.db = db

    def generar_codigo(self):
        return random.randint(100000, 999999)

    async def guardar_codigo(self, correo: str):
        codigo = self.generar_codigo()
        expires_at = datetime.utcnow() + timedelta(minutes=10)

        # Verificación del correo(Si existe o no)
        result = await self.db.execute(
            select(RecoveryCodes).where(RecoveryCodes.correo == correo)
        )
        existing_code = result.scalar_one_or_none()

        if existing_code:
            # Actualizar el codigo viejo(por el nuevo)
            existing_code.codigo = codigo
            existing_code.expiresin = expires_at
            existing_code.usado = False
            await self.db.commit()
            await self.db.refresh(existing_code)
        else:
            # Crear codigo si no hay ninguno asociado
            recovery = RecoveryCodes(
                correo=correo,
                codigo=codigo,
                usado=False,
                expiresin=expires_at
            )
            self.db.add(recovery)
            await self.db.commit()

        await send_code_email(correo, str(codigo))
        return codigo


    async def verificar_codigo(self, correo: str, codigo: int):
        result = await self.db.execute(
            select(RecoveryCodes).where(
                RecoveryCodes.correo == correo,
                RecoveryCodes.codigo == codigo,
                RecoveryCodes.usado == False
            )
        )
        recovery = result.scalar_one_or_none()

        if not recovery or not recovery.expiresin or recovery.expiresin < datetime.utcnow():
            return None

        recovery.usado = True
        await self.db.commit()
        return recovery

    def generar_token_acceso(self, correo: str):
        payload = {
            "sub": correo,
            "exp": datetime.utcnow() + timedelta(hours=24)
        }
        # Usar claves de configuración en mayúsculas conforme a Settings
        return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

    def generar_token_temporal(self, correo: str):
        payload = {
            "sub": correo,
            "exp": datetime.utcnow() + timedelta(minutes=15)
        }
        # Usar claves de configuración en mayúsculas conforme a Settings
        return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

    def verificar_token(self, token: str):
        try:
            # Usar claves de configuración en mayúsculas conforme a Settings
            payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
            return payload.get("sub")
        except ExpiredSignatureError:
            return None
        except JWTError:
            return None

    async def cambiar_clave(self, correo: str, nueva_clave: str):
        result = await self.db.execute(select(Users).where(Users.correo == correo))
        user = result.scalars().first()

        if user:
            user.clave = pwd_context.hash(nueva_clave)
            await self.db.commit()
            await self.db.refresh(user)
            return True
        return False

    async def login_user(self, correo: str, clave: str):
        result = await self.db.execute(select(Users).where(Users.correo == correo))
        user = result.scalars().first()

        if not user or not pwd_context.verify(clave, user.clave) or not user.estado:
            return None

        token = self.generar_token_acceso(correo)
        return {"token": token, "username": user.username}

    async def register_user(self, username: str, correo: str, clave: str):
        # Verificar unicidad de correo y username
        existing_by_email = (await self.db.execute(select(Users).where(Users.correo == correo))).scalars().first()
        if existing_by_email:
            return {"ok": False, "detail": "El correo ya está registrado"}
        existing_by_username = (await self.db.execute(select(Users).where(Users.username == username))).scalars().first()
        if existing_by_username:
            return {"ok": False, "detail": "El nombre de usuario ya está en uso"}

        user = Users(
            username=username,
            correo=correo,
            clave=pwd_context.hash(clave),
            estado=True,
        )
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)

        # Enviar correo de bienvenida (no bloquea el flujo si falla)
        await send_welcome_email(correo, username)

        # Crear también el usuario en Mongo (para login vía /api/v1/users/login)
        try:
            users_repo = UsersRepository()
            dto = SendUsersDTO(
                username=username,
                correo=correo,
                clave=clave,
                estado=True,
                id_rol=0
            )
            await users_repo.add_user(dto)
        except Exception:
            # No bloquear registro SQL si falla Mongo
            pass

        token = self.generar_token_acceso(correo)
        return {"ok": True, "token": token, "username": username}
    
    async def obtener_todos_los_codigos(self):
        result = await self.db.execute(select(RecoveryCodes))
        codigos = result.scalars().all()

        lista_codigos = []
        for code in codigos:
            lista_codigos.append({
                "correo": code.correo,
                "codigo": code.codigo,
                "expira": code.expiresin.isoformat(), 
                "usado": code.usado
            })

        return lista_codigos
    
    async def eliminar_todos_los_codigos(self):
        await self.db.execute(delete(RecoveryCodes))
        await self.db.commit()



        
