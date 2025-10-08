import sys
import os

# Agregar el directorio raíz al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import sync_engine
from sqlalchemy import text

def drop_all_tables():
    """Eliminar todas las tablas existentes"""
    try:
        with sync_engine.connect() as conn:
            print("Eliminando todas las tablas...")
            
            # Obtener todas las tablas
            result = conn.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public' 
                ORDER BY table_name;
            """))
            
            tables = [row[0] for row in result]
            print(f"Tablas encontradas: {tables}")
            
            # Eliminar todas las tablas con CASCADE
            for table in tables:
                print(f"Eliminando tabla: {table}")
                conn.execute(text(f"DROP TABLE IF EXISTS {table} CASCADE;"))
            
            # Eliminar todos los tipos enum
            print("Eliminando tipos enum...")
            conn.execute(text("DROP TYPE IF EXISTS enum_tipo_documento CASCADE;"))
            conn.execute(text("DROP TYPE IF EXISTS enum_estado_compras CASCADE;"))
            conn.execute(text("DROP TYPE IF EXISTS enum_tipo_venta CASCADE;"))
            conn.execute(text("DROP TYPE IF EXISTS enum_estado_ventas CASCADE;"))
            conn.execute(text("DROP TYPE IF EXISTS enum_estado_abonos CASCADE;"))
            conn.execute(text("DROP TYPE IF EXISTS enum_tipo_pago CASCADE;"))
            conn.execute(text("DROP TYPE IF EXISTS enum_estado_devoluciones CASCADE;"))
            
            conn.commit()
            
            print("✅ Todas las tablas y tipos han sido eliminados!")
            
            # Verificar que no queden tablas
            result = conn.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public';
            """))
            
            remaining_tables = [row[0] for row in result]
            if remaining_tables:
                print(f"⚠️ Tablas restantes: {remaining_tables}")
            else:
                print("✅ No quedan tablas en la base de datos")
                
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    drop_all_tables()