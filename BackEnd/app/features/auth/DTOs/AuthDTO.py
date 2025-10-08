from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime, date
from app.features.auth.domain.User import UserState, UserRole
from app.core.permissions import Permission


class UserCreateDTO(BaseModel):
    """DTO para crear un nuevo usuario"""
    nombre: str = Field(..., min_length=2, max_length=100, description="Nombre del usuario")
    correo: EmailStr = Field(..., description="Correo electrónico del usuario")
    clave: str = Field(..., min_length=6, description="Contraseña del usuario")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "nombre": "Juan Pérez",
                "correo": "juan.perez@example.com",
                "clave": "mi_password_seguro"
            }
        }
    )


class AdminUserCreateDTO(BaseModel):
    """DTO para crear usuario por administrador"""
    nombre: str = Field(..., min_length=2, max_length=100, description="Nombre del usuario")
    correo: EmailStr = Field(..., description="Correo electrónico del usuario")
    clave: str = Field(..., min_length=6, description="Contraseña del usuario")
    rol: UserRole = Field(..., description="Rol del usuario")
    telefono: Optional[str] = Field(None, max_length=20, description="Teléfono del usuario")
    direccion: Optional[str] = Field(None, max_length=200, description="Dirección del usuario")
    fecha_nacimiento: Optional[date] = Field(None, description="Fecha de nacimiento")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "nombre": "Juan Pérez",
                "correo": "juan.perez@example.com",
                "clave": "mi_password_seguro",
                "rol": "VENDEDOR",
                "telefono": "+1234567890",
                "direccion": "Calle 123, Ciudad",
                "fecha_nacimiento": "1990-01-15"
            }
        }
    )


class UserUpdateDTO(BaseModel):
    """DTO para actualizar un usuario existente"""
    nombre: Optional[str] = Field(None, min_length=2, max_length=100, description="Nombre del usuario")
    correo: Optional[EmailStr] = Field(None, description="Correo electrónico del usuario")
    telefono: Optional[str] = Field(None, max_length=20, description="Teléfono del usuario")
    direccion: Optional[str] = Field(None, max_length=200, description="Dirección del usuario")
    fecha_nacimiento: Optional[date] = Field(None, description="Fecha de nacimiento")
    estado: Optional[UserState] = Field(None, description="Estado del usuario")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "nombre": "Juan Carlos Pérez",
                "telefono": "+1234567890",
                "direccion": "Nueva Calle 456, Ciudad",
                "estado": "ACTIVE"
            }
        }
    )


class UserResponseDTO(BaseModel):
    """DTO para respuesta de usuario"""
    id: str = Field(..., description="ID único del usuario")
    nombre: str = Field(..., description="Nombre del usuario")
    correo: str = Field(..., description="Correo electrónico del usuario")
    telefono: Optional[str] = Field(None, description="Teléfono del usuario")
    direccion: Optional[str] = Field(None, description="Dirección del usuario")
    fecha_nacimiento: Optional[date] = Field(None, description="Fecha de nacimiento")
    estado: UserState = Field(..., description="Estado del usuario")
    rol: UserRole = Field(..., description="Rol principal del usuario")
    roles_adicionales: Optional[List[UserRole]] = Field(default=[], description="Roles adicionales")
    verificado: bool = Field(..., description="Si el usuario está verificado")
    ultimo_login: Optional[datetime] = Field(None, description="Último inicio de sesión")
    created_at: datetime = Field(..., description="Fecha de creación")
    updated_at: Optional[datetime] = Field(None, description="Fecha de última actualización")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "nombre": "Juan Pérez",
                "correo": "juan.perez@example.com",
                "telefono": "+1234567890",
                "direccion": "Calle 123, Ciudad",
                "fecha_nacimiento": "1990-01-15",
                "estado": "ACTIVE",
                "rol": "CLIENTE",
                "roles_adicionales": [],
                "verificado": True,
                "ultimo_login": "2024-01-15T15:45:00Z",
                "created_at": "2024-01-15T10:30:00Z",
                "updated_at": "2024-01-15T15:45:00Z"
            }
        }
    )


class UserListResponseDTO(BaseModel):
    """DTO para respuesta de lista de usuarios"""
    users: List[UserResponseDTO] = Field(..., description="Lista de usuarios")
    total: int = Field(..., description="Total de usuarios")
    skip: int = Field(..., description="Número de usuarios omitidos")
    limit: int = Field(..., description="Límite de usuarios por página")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "users": [],
                "total": 150,
                "skip": 0,
                "limit": 100
            }
        }
    )


class LoginDTO(BaseModel):
    """DTO para login de usuario"""
    correo: EmailStr = Field(..., description="Correo electrónico del usuario")
    clave: str = Field(..., description="Contraseña del usuario")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "correo": "juan.perez@example.com",
                "clave": "mi_password_seguro"
            }
        }
    )


class TokenResponseDTO(BaseModel):
    """DTO para respuesta de token"""
    access_token: str = Field(..., description="Token de acceso JWT")
    refresh_token: str = Field(..., description="Token de renovación")
    token_type: str = Field(default="bearer", description="Tipo de token")
    expires_in: int = Field(..., description="Tiempo de expiración en segundos")
    user: UserResponseDTO = Field(..., description="Información del usuario")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "token_type": "bearer",
                "expires_in": 3600,
                "user": {
                    "id": "507f1f77bcf86cd799439011",
                    "nombre": "Juan Pérez",
                    "correo": "juan.perez@example.com",
                    "estado": "ACTIVE",
                    "rol": "CLIENTE"
                }
            }
        }
    )


class RefreshTokenDTO(BaseModel):
    """DTO para renovar token"""
    refresh_token: str = Field(..., description="Token de renovación")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            }
        }
    )


class RoleAssignmentDTO(BaseModel):
    """DTO para asignar/remover roles"""
    rol: UserRole = Field(..., description="Rol a asignar o remover")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "rol": "VENDEDOR"
            }
        }
    )


class PermissionAssignmentDTO(BaseModel):
    """DTO para asignar/remover permisos especiales"""
    permiso: str = Field(..., description="Permiso a asignar o remover")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "permiso": "MANAGE_PRODUCTS"
            }
        }
    )


class UserStatsDTO(BaseModel):
    """DTO para estadísticas de usuarios"""
    total_usuarios: int = Field(..., description="Total de usuarios")
    usuarios_activos: int = Field(..., description="Usuarios activos")
    usuarios_inactivos: int = Field(..., description="Usuarios inactivos")
    usuarios_pendientes: int = Field(..., description="Usuarios pendientes de verificación")
    usuarios_por_rol: dict = Field(..., description="Conteo de usuarios por rol")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "total_usuarios": 150,
                "usuarios_activos": 120,
                "usuarios_inactivos": 25,
                "usuarios_pendientes": 5,
                "usuarios_por_rol": {
                    "ADMIN": 2,
                    "CLIENTE": 100,
                    "VENDEDOR": 40,
                    "SUPERVISOR": 8
                }
            }
        }
    )


class RecoveryCodeRequestDTO(BaseModel):
    """DTO para solicitar código de recuperación"""
    correo: EmailStr = Field(..., description="Correo electrónico para enviar el código")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "correo": "usuario@example.com"
            }
        }
    )


class RecoveryCodeVerifyDTO(BaseModel):
    """DTO para verificar código de recuperación"""
    correo: EmailStr = Field(..., description="Correo electrónico asociado al código")
    codigo: int = Field(..., ge=100000, le=999999, description="Código de recuperación de 6 dígitos")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "correo": "usuario@example.com",
                "codigo": 123456
            }
        }
    )


class PasswordChangeDTO(BaseModel):
    """DTO para cambiar contraseña"""
    nueva_clave: str = Field(..., min_length=6, description="Nueva contraseña")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "nueva_clave": "nueva_password_segura"
            }
        }
    )


class PasswordResetDTO(BaseModel):
    """DTO para resetear contraseña con token"""
    token: str = Field(..., description="Token temporal de recuperación")
    nueva_clave: str = Field(..., min_length=6, description="Nueva contraseña")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "nueva_clave": "nueva_password_segura"
            }
        }
    )


class RecoveryCodeResponseDTO(BaseModel):
    """DTO para respuesta de código de recuperación"""
    correo: str = Field(..., description="Correo electrónico")
    codigo: int = Field(..., description="Código de recuperación")
    usado: bool = Field(..., description="Estado del código")
    expires_at: datetime = Field(..., description="Fecha de expiración")
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "correo": "usuario@example.com",
                "codigo": 123456,
                "usado": False,
                "expires_at": "2024-01-15T10:30:00Z"
            }
        }
    )