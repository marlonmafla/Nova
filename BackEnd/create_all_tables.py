import sys
import os

# Agregar el directorio raíz al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import sync_engine, Base
from app.context.FashionLabContext import *

def create_all_tables():
    """Crear todas las tablas del modelo FashionLab"""
    try:
        print("Iniciando creación de todas las tablas...")
        
        # Crear todas las tablas definidas en los modelos usando el motor síncrono
        Base.metadata.create_all(bind=sync_engine)
        
        print("✅ Todas las tablas se crearon exitosamente!")
        
        # Mostrar las tablas creadas
        from sqlalchemy import text
        with sync_engine.connect() as conn:
            result = conn.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public' 
                ORDER BY table_name;
            """))
            
            tables = [row[0] for row in result]
            print(f"\n📋 Tablas creadas ({len(tables)} total):")
            for table in tables:
                print(f"  - {table}")
                
    except Exception as e:
        print(f"❌ Error al crear las tablas: {e}")
        raise

if __name__ == "__main__":
    create_all_tables()