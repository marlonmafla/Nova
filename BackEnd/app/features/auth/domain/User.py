# Beanie
from beanie import Document
# Pydantic
from pydantic import BaseModel, Field, EmailStr, ConfigDict
# Python
from typing import Optional, List
from datetime import datetime, date
from enum import Enum

class UserState(str, Enum):
    """Estados posibles del usuario"""
    ACTIVE = "ACTIVE"
    INACTIVE = "INACTIVE"
    SUSPENDED = "SUSPENDED"
    PENDING = "PENDING"

class UserRole(str, Enum):
    """Roles posibles del usuario"""
    ADMIN = "ADMIN"
    CLIENTE = "CLIENTE"
    VENDEDOR = "VENDEDOR"
    SUPERVISOR = "SUPERVISOR"

class User(Document):
    """Modelo de usuario para MongoDB con Beanie"""
    
    # Información básica
    nombre: str = Field(..., min_length=2, max_length=100, description="Nombre del usuario")
    correo: EmailStr = Field(..., description="Correo electrónico único del usuario")
    clave: str = Field(..., description="Contraseña hasheada del usuario")
    
    # Información adicional
    telefono: Optional[str] = Field(None, max_length=20, description="Teléfono del usuario")
    direccion: Optional[str] = Field(None, max_length=200, description="Dirección del usuario")
    fecha_nacimiento: Optional[date] = Field(None, description="Fecha de nacimiento")
    
    # Estado y roles
    estado: UserState = Field(default=UserState.ACTIVE, description="Estado del usuario")
    rol: UserRole = Field(default=UserRole.CLIENTE, description="Rol principal del usuario")
    roles_adicionales: Optional[List[UserRole]] = Field(default=[], description="Roles adicionales")
    
    # Verificación y seguridad
    verificado: bool = Field(default=False, description="Si el usuario está verificado")
    ultimo_login: Optional[datetime] = Field(None, description="Último inicio de sesión")
    
    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow, description="Fecha de creación")
    updated_at: Optional[datetime] = Field(None, description="Fecha de última actualización")
    
    # Propiedades calculadas
    @property
    def is_active(self) -> bool:
        """Verifica si el usuario está activo"""
        return self.estado == UserState.ACTIVE
    
    @property
    def is_staff(self) -> bool:
        """Verifica si el usuario es staff (admin, supervisor o vendedor)"""
        staff_roles = {UserRole.ADMIN, UserRole.SUPERVISOR, UserRole.VENDEDOR}
        return self.rol in staff_roles or any(role in staff_roles for role in self.roles_adicionales)
    
    @property
    def is_admin(self) -> bool:
        """Verifica si el usuario es administrador"""
        return self.rol == UserRole.ADMIN or UserRole.ADMIN in self.roles_adicionales
    
    def has_role(self, role: UserRole) -> bool:
        """Verifica si el usuario tiene un rol específico"""
        return self.rol == role or role in self.roles_adicionales
    
    def add_role(self, role: UserRole) -> None:
        """Añade un rol adicional al usuario"""
        if role != self.rol and role not in self.roles_adicionales:
            self.roles_adicionales.append(role)
    
    def remove_role(self, role: UserRole) -> None:
        """Remueve un rol adicional del usuario"""
        if role in self.roles_adicionales:
            self.roles_adicionales.remove(role)
    
    class Settings:
        name = "users"
        indexes = [
            "correo",
            "estado",
            "rol",
            "created_at"
        ]
    
    model_config = ConfigDict(
        json_encoders={
            datetime: lambda v: v.isoformat(),
            date: lambda v: v.isoformat()
        },
        populate_by_name=True,
        use_enum_values=True
    )