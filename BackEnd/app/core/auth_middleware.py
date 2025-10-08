# FastAPI
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
# JWT
from jose import jwt, JWTError
# Settings
from app.core.settings import settings
# User domain
from app.features.auth.domain.User import User, UserRole
# Python
from typing import Optional, Callable

# Seguridad con HTTPBearer
security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> User:
    """Obtiene el usuario actual desde el token JWT"""
    token = credentials.credentials
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        correo: str = payload.get("sub")
        if correo is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token inválido"
            )
        
        # Aquí deberías obtener el usuario completo desde la base de datos
        # Por ahora retornamos un usuario básico
        user = User(
            correo=correo,
            nombre="Usuario",
            apellido="Sistema",
            rol="user"
        )
        return user
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido o expirado"
        )

def require_staff() -> Callable:
    """Requiere que el usuario sea staff"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        if not hasattr(current_user, 'is_staff') or not current_user.is_staff:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Acceso denegado: se requieren permisos de staff"
            )
        return current_user
    return dependency

def require_view_clients() -> Callable:
    """Requiere permisos para ver clientes"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        # Implementar lógica de permisos específicos aquí
        return current_user
    return dependency

def require_create_clients() -> Callable:
    """Requiere permisos para crear clientes"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        # Implementar lógica de permisos específicos aquí
        return current_user
    return dependency

def require_manage_clients() -> Callable:
    """Requiere permisos para gestionar clientes"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        # Implementar lógica de permisos específicos aquí
        return current_user
    return dependency

def require_view_products() -> Callable:
    """Requiere permisos para ver productos"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_create_products() -> Callable:
    """Requiere permisos para crear productos"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_manage_products() -> Callable:
    """Requiere permisos para gestionar productos"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_view_sales() -> Callable:
    """Requiere permisos para ver ventas"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_create_sales() -> Callable:
    """Requiere permisos para crear ventas"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_manage_sales() -> Callable:
    """Requiere permisos para gestionar ventas"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_product_management() -> Callable:
    """Requiere permisos para gestión de productos"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_admin_or_supervisor() -> Callable:
    """Requiere que el usuario sea admin o supervisor"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        if not (current_user.is_admin or current_user.has_role(UserRole.SUPERVISOR)):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Acceso denegado: se requieren permisos de administrador o supervisor"
            )
        return current_user
    return dependency

def require_sales_management() -> Callable:
    """Requiere permisos para gestión de ventas"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency

def require_reports_access() -> Callable:
    """Requiere permisos para acceder a reportes"""
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        return current_user
    return dependency