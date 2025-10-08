import asyncio
import app.core.database as db
from app.context.FashionLabContext import RecoveryCodes, Roles, Users, Permissions, RolesPermissions

async def create_all_tables():
    """Crea todas las tablas usando SQLAlchemy"""
    try:
        print("Creando todas las tablas usando SQLAlchemy...")
        # Inicializar SQLAlchemy si aún no está configurado
        db.init_sqlalchemy()
        
        # Crear sólo las tablas necesarias para Auth en SQLite
        async with db.engine.begin() as conn:
            await conn.run_sync(lambda sync_conn: RecoveryCodes.__table__.create(sync_conn, checkfirst=True))
            await conn.run_sync(lambda sync_conn: Permissions.__table__.create(sync_conn, checkfirst=True))
            await conn.run_sync(lambda sync_conn: Roles.__table__.create(sync_conn, checkfirst=True))
            await conn.run_sync(lambda sync_conn: RolesPermissions.__table__.create(sync_conn, checkfirst=True))
            await conn.run_sync(lambda sync_conn: Users.__table__.create(sync_conn, checkfirst=True))
        
        print("Todas las tablas han sido creadas exitosamente.")
        
    except Exception as e:
        print(f"Error al crear las tablas: {e}")

if __name__ == "__main__":
    asyncio.run(create_all_tables())