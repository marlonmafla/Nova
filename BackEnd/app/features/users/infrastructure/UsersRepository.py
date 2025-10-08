# MongoDB
from beanie import PydanticObjectId
from beanie.exceptions import RevisionIdWasChanged
from pymongo.errors import DuplicateKeyError
# Models
from app.features.users.domain.User import User
from app.features.roles.domain.Role import Role
# DTOs
from app.features.users.DTOs.SendUsersDTO import SendUsersDTO
from app.features.users.DTOs.GetUsersDTO import GetUsersDTO
# Model
from app.features.users.domain.UsersModel import UsersModel
# Exceptions
from app.features.users.exceptions.UserNotFoundException import UserNotFoundException
from app.features.users.exceptions.UserEmailAlreadyExistException import UserEmailAlreadyExistException
# Shared
from app.shared.exceptions.AppException import AppException
# Python
from typing import List, Optional
from datetime import datetime, timedelta

from passlib.context import CryptContext
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
from jose import jwt
from app.core.settings import settings

# Email (Resend)
from app.features.auth.infrastructure.Email_Service import send_welcome_email


class UsersRepository:
    def __init__(self):
        pass

    # Obtener todos los usuarios con su rol
    async def get_all_users(self, page_index: int, page_size: int) -> List[GetUsersDTO]:
        skip = (page_index - 1) * page_size
        users = await User.find_all().skip(skip).limit(page_size).to_list()
        
        result = []
        for user in users:
            # Obtener el rol si existe
            rol_name = "Sin rol"
            if user.id_rol:
                role = await Role.get(user.id_rol)
                if role:
                    rol_name = role.nombre
            
            user_dto = GetUsersDTO(
                id_usuario=user.id_usuario,
                username=user.username,
                correo=user.correo,
                estado=user.estado,
                rol=rol_name
            )
            result.append(user_dto)
        
        return result

    # Obtener usuario por ID con rol (para mostrar datos, no para modificar)
    async def get_user_by_id(self, user_id: int) -> UsersModel:
        user = await User.find_one(User.id_usuario == user_id)
        if not user:
            raise UserNotFoundException(user_id)

        # Obtener el rol
        rol_name = "Sin rol"
        if user.id_rol:
            role = await Role.get(user.id_rol)
            if role:
                rol_name = role.nombre

        return UsersModel(
            id_usuario=user.id_usuario,
            username=user.username,
            correo=user.correo,
            estado=user.estado,
            rol=rol_name
        )

    # Obtener usuario por correo
    async def get_user_by_email(self, correo: str) -> Optional[User]:
        return await User.find_one(User.correo == correo)

    # Generar token de acceso JWT
    def _generate_access_token(self, correo: str) -> str:
        payload = {
            "sub": correo,
            "exp": datetime.utcnow() + timedelta(hours=24)
        }
        return jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.ALGORITHM)

    # Login de usuario (validación con MongoDB)
    async def login_user(self, correo: str, clave: str) -> dict | None:
        user = await self.get_user_by_email(correo)
        if not user or not pwd_context.verify(clave, user.clave) or not user.estado:
            return None
        token = self._generate_access_token(correo)
        return {
            "token": token,
            "username": user.username,
            "correo": user.correo
        }

    # Agregar usuario
    async def add_user(self, user: SendUsersDTO) -> UsersModel:
        # Verificar si el correo ya existe
        existing_user = await self.get_user_by_email(user.correo)
        if existing_user:
            raise UserEmailAlreadyExistException()

        try:
            # Hash de la contraseña
            hashed_password = pwd_context.hash(user.clave)
            
            # Crear nuevo usuario
            new_user = User(
                username=user.username,
                correo=user.correo,
                clave=hashed_password,
                estado=user.estado,
                id_rol=PydanticObjectId(user.id_rol) if user.id_rol else None
            )
            
            # Generar ID secuencial
            last_user = await User.find_all().sort(-User.id_usuario).limit(1).to_list()
            new_user.id_usuario = (last_user[0].id_usuario + 1) if last_user else 1
            
            await new_user.insert()
            # Enviar correo de bienvenida
            try:
                await send_welcome_email(new_user.correo, new_user.username)
            except Exception:
                # Evitar que un fallo de email impida crear el usuario
                pass
            
            return UsersModel(
                id_usuario=new_user.id_usuario,
                username=new_user.username,
                correo=new_user.correo,
                estado=new_user.estado,
                rol="Sin rol"
            )

        except DuplicateKeyError:
            raise UserEmailAlreadyExistException()
        except Exception as e:
            raise AppException(status_code=500, detail=f"Error inesperado al guardar el usuario: {str(e)}")

    # Modificar usuario
    async def modify_user(self, user_id: int, user: SendUsersDTO) -> UsersModel:
        actual_user = await User.find_one(User.id_usuario == user_id)
        if not actual_user:
            raise UserNotFoundException(user_id)

        try:
            # Actualizar campos
            update_data = user.dict(exclude_unset=True)
            if 'id_rol' in update_data and update_data['id_rol']:
                update_data['id_rol'] = PydanticObjectId(update_data['id_rol'])
            
            for key, value in update_data.items():
                setattr(actual_user, key, value)

            await actual_user.save()
            
            return UsersModel(
                id_usuario=actual_user.id_usuario,
                username=actual_user.username,
                correo=actual_user.correo,
                estado=actual_user.estado,
                rol="Sin rol"
            )

        except DuplicateKeyError:
            raise UserEmailAlreadyExistException()
        except Exception as e:
            raise AppException(status_code=500, detail=f"Error inesperado al modificar el usuario: {str(e)}")

    # Eliminar usuario
    async def delete_user(self, user_id: int) -> UsersModel:
        user = await User.find_one(User.id_usuario == user_id)
        if not user:
            raise UserNotFoundException(user_id)

        try:
            user_model = UsersModel(
                id_usuario=user.id_usuario,
                username=user.username,
                correo=user.correo,
                estado=user.estado,
                rol="Sin rol"
            )
            
            await user.delete()
            return user_model

        except Exception as e:
            raise AppException(status_code=500, detail=f"Error inesperado al eliminar el usuario: {str(e)}")

    # Cambiar estado usuario
    async def change_state_user(self, user_id: int, new_state: bool) -> UsersModel:
        actual_user = await User.find_one(User.id_usuario == user_id)
        if not actual_user:
            raise UserNotFoundException(user_id)

        try:
            actual_user.estado = new_state
            await actual_user.save()
            
            return UsersModel(
                id_usuario=actual_user.id_usuario,
                username=actual_user.username,
                correo=actual_user.correo,
                estado=actual_user.estado,
                rol="Sin rol"
            )

        except Exception as e:
            raise AppException(status_code=500, detail=f"Error inesperado al cambiar el estado del usuario: {str(e)}")
