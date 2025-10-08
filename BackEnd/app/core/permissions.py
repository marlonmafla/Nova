from enum import Enum
from typing import List, Dict


class Permission(str, Enum):
    """Enumeración de permisos del sistema"""
    
    # Permisos de usuarios
    VIEW_USERS = "VIEW_USERS"
    CREATE_USERS = "CREATE_USERS"
    UPDATE_USERS = "UPDATE_USERS"
    DELETE_USERS = "DELETE_USERS"
    MANAGE_USER_ROLES = "MANAGE_USER_ROLES"
    
    # Permisos de productos
    VIEW_PRODUCTS = "VIEW_PRODUCTS"
    CREATE_PRODUCTS = "CREATE_PRODUCTS"
    UPDATE_PRODUCTS = "UPDATE_PRODUCTS"
    DELETE_PRODUCTS = "DELETE_PRODUCTS"
    MANAGE_INVENTORY = "MANAGE_INVENTORY"
    
    # Permisos de ventas
    VIEW_SALES = "VIEW_SALES"
    CREATE_SALES = "CREATE_SALES"
    UPDATE_SALES = "UPDATE_SALES"
    DELETE_SALES = "DELETE_SALES"
    MANAGE_SALES = "MANAGE_SALES"
    
    # Permisos de clientes
    VIEW_CLIENTS = "VIEW_CLIENTS"
    CREATE_CLIENTS = "CREATE_CLIENTS"
    UPDATE_CLIENTS = "UPDATE_CLIENTS"
    DELETE_CLIENTS = "DELETE_CLIENTS"
    
    # Permisos de compras
    VIEW_PURCHASES = "VIEW_PURCHASES"
    CREATE_PURCHASES = "CREATE_PURCHASES"
    UPDATE_PURCHASES = "UPDATE_PURCHASES"
    DELETE_PURCHASES = "DELETE_PURCHASES"
    
    # Permisos de reportes
    VIEW_REPORTS = "VIEW_REPORTS"
    GENERATE_REPORTS = "GENERATE_REPORTS"
    EXPORT_REPORTS = "EXPORT_REPORTS"
    
    # Permisos administrativos
    ADMIN_ACCESS = "ADMIN_ACCESS"
    SYSTEM_CONFIG = "SYSTEM_CONFIG"
    BACKUP_RESTORE = "BACKUP_RESTORE"
    
    # Permisos de categorías y marcas
    MANAGE_CATEGORIES = "MANAGE_CATEGORIES"
    MANAGE_BRANDS = "MANAGE_BRANDS"
    MANAGE_SIZES = "MANAGE_SIZES"
    MANAGE_COLORS = "MANAGE_COLORS"


# Mapeo de roles a permisos por defecto
ROLE_PERMISSIONS: Dict[str, List[Permission]] = {
    "ADMIN": [
        # Acceso completo a todo
        Permission.ADMIN_ACCESS,
        Permission.SYSTEM_CONFIG,
        Permission.BACKUP_RESTORE,
        # Usuarios
        Permission.VIEW_USERS,
        Permission.CREATE_USERS,
        Permission.UPDATE_USERS,
        Permission.DELETE_USERS,
        Permission.MANAGE_USER_ROLES,
        # Productos
        Permission.VIEW_PRODUCTS,
        Permission.CREATE_PRODUCTS,
        Permission.UPDATE_PRODUCTS,
        Permission.DELETE_PRODUCTS,
        Permission.MANAGE_INVENTORY,
        # Ventas
        Permission.VIEW_SALES,
        Permission.CREATE_SALES,
        Permission.UPDATE_SALES,
        Permission.DELETE_SALES,
        Permission.MANAGE_SALES,
        # Clientes
        Permission.VIEW_CLIENTS,
        Permission.CREATE_CLIENTS,
        Permission.UPDATE_CLIENTS,
        Permission.DELETE_CLIENTS,
        # Compras
        Permission.VIEW_PURCHASES,
        Permission.CREATE_PURCHASES,
        Permission.UPDATE_PURCHASES,
        Permission.DELETE_PURCHASES,
        # Reportes
        Permission.VIEW_REPORTS,
        Permission.GENERATE_REPORTS,
        Permission.EXPORT_REPORTS,
        # Categorías y marcas
        Permission.MANAGE_CATEGORIES,
        Permission.MANAGE_BRANDS,
        Permission.MANAGE_SIZES,
        Permission.MANAGE_COLORS,
    ],
    
    "SUPERVISOR": [
        # Productos
        Permission.VIEW_PRODUCTS,
        Permission.CREATE_PRODUCTS,
        Permission.UPDATE_PRODUCTS,
        Permission.MANAGE_INVENTORY,
        # Ventas
        Permission.VIEW_SALES,
        Permission.CREATE_SALES,
        Permission.UPDATE_SALES,
        Permission.MANAGE_SALES,
        # Clientes
        Permission.VIEW_CLIENTS,
        Permission.CREATE_CLIENTS,
        Permission.UPDATE_CLIENTS,
        # Compras
        Permission.VIEW_PURCHASES,
        Permission.CREATE_PURCHASES,
        Permission.UPDATE_PURCHASES,
        # Reportes
        Permission.VIEW_REPORTS,
        Permission.GENERATE_REPORTS,
        # Categorías y marcas
        Permission.MANAGE_CATEGORIES,
        Permission.MANAGE_BRANDS,
        Permission.MANAGE_SIZES,
        Permission.MANAGE_COLORS,
    ],
    
    "VENDEDOR": [
        # Productos (solo lectura y actualización de inventario)
        Permission.VIEW_PRODUCTS,
        Permission.MANAGE_INVENTORY,
        # Ventas
        Permission.VIEW_SALES,
        Permission.CREATE_SALES,
        Permission.UPDATE_SALES,
        # Clientes
        Permission.VIEW_CLIENTS,
        Permission.CREATE_CLIENTS,
        Permission.UPDATE_CLIENTS,
        # Reportes básicos
        Permission.VIEW_REPORTS,
    ],
    
    "CLIENTE": [
        # Solo permisos básicos de cliente
        Permission.VIEW_PRODUCTS,
    ]
}


def get_permissions_for_role(role: str) -> List[Permission]:
    """Obtiene los permisos para un rol específico"""
    return ROLE_PERMISSIONS.get(role, [])


def has_permission(user_roles: List[str], required_permission: Permission) -> bool:
    """Verifica si un usuario con ciertos roles tiene un permiso específico"""
    for role in user_roles:
        if required_permission in get_permissions_for_role(role):
            return True
    return False


def get_all_permissions_for_user(user_roles: List[str]) -> List[Permission]:
    """Obtiene todos los permisos únicos para un usuario basado en sus roles"""
    all_permissions = set()
    for role in user_roles:
        all_permissions.update(get_permissions_for_role(role))
    return list(all_permissions)