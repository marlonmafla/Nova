import psycopg2
from app.core.settings import settings

def drop_all_tables():
    """Elimina todas las tablas de la base de datos FashionLab"""
    connection = None
    cursor = None
    
    try:
        # Conectar a la base de datos
        connection = psycopg2.connect(
            host=settings.DB_HOST,
            port=settings.DB_PORT,
            database=settings.DB_NAME,
            user=settings.DB_USER,
            password=settings.DB_PASSWORD
        )
        
        cursor = connection.cursor()
        
        # Obtener todas las tablas del esquema public
        cursor.execute("""
            SELECT tablename FROM pg_tables 
            WHERE schemaname = 'public'
        """)
        
        tables = cursor.fetchall()
        
        if not tables:
            print("No hay tablas para eliminar.")
            return
        
        print(f"Eliminando {len(tables)} tablas...")
        
        # Desactivar las restricciones de clave foránea temporalmente
        cursor.execute("SET session_replication_role = replica;")
        
        # Eliminar cada tabla
        for table in tables:
            table_name = table[0]
            print(f"Eliminando tabla: {table_name}")
            cursor.execute(f"DROP TABLE IF EXISTS {table_name} CASCADE;")
        
        # Reactivar las restricciones de clave foránea
        cursor.execute("SET session_replication_role = DEFAULT;")
        
        # Confirmar los cambios
        connection.commit()
        print("Todas las tablas han sido eliminadas exitosamente.")
        
    except Exception as e:
        print(f"Error al eliminar las tablas: {e}")
        if connection:
            connection.rollback()
    
    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()

if __name__ == "__main__":
    drop_all_tables()