import sys
import os

# Agregar el directorio raíz al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import sync_engine
from sqlalchemy import text

def check_table_structure():
    """Verificar la estructura de las tablas existentes"""
    try:
        with sync_engine.connect() as conn:
            # Verificar estructura de la tabla roles
            print("=== Estructura de la tabla 'roles' ===")
            result = conn.execute(text("""
                SELECT column_name, data_type, is_nullable
                FROM information_schema.columns 
                WHERE table_name = 'roles' 
                ORDER BY ordinal_position;
            """))
            
            for row in result:
                print(f"  {row[0]} - {row[1]} - Nullable: {row[2]}")
            
            # Verificar estructura de la tabla users
            print("\n=== Estructura de la tabla 'users' ===")
            result = conn.execute(text("""
                SELECT column_name, data_type, is_nullable
                FROM information_schema.columns 
                WHERE table_name = 'users' 
                ORDER BY ordinal_position;
            """))
            
            for row in result:
                print(f"  {row[0]} - {row[1]} - Nullable: {row[2]}")
                
            # Verificar todas las tablas
            print("\n=== Todas las tablas ===")
            result = conn.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public' 
                ORDER BY table_name;
            """))
            
            tables = [row[0] for row in result]
            for table in tables:
                print(f"  - {table}")
                
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    check_table_structure()