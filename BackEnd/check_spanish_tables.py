import psycopg2
from app.core.settings import settings

def check_spanish_tables():
    """Verifica las tablas con nombres en español en la base de datos FashionLab"""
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
            ORDER BY tablename
        """)
        
        tables = cursor.fetchall()
        
        print("Tablas existentes en la base de datos:")
        for table in tables:
            print(f"- {table[0]}")
        
        # Verificar específicamente si existe la tabla productos
        cursor.execute("""
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = 'productos'
            )
        """)
        
        productos_exists = cursor.fetchone()[0]
        print(f"\n¿Existe la tabla 'productos'? {productos_exists}")
        
    except Exception as e:
        print(f"Error al verificar las tablas: {e}")
    
    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()

if __name__ == "__main__":
    check_spanish_tables()