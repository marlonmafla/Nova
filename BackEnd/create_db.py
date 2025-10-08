import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

def create_database():
    try:
        # Conectar a PostgreSQL con la base de datos postgres (default)
        conn = psycopg2.connect(
            host="localhost",
            port=5432,
            user="postgres",
            password="admin123",
            dbname="postgres"
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cursor = conn.cursor()
        
        # Verificar si la base de datos ya existe
        cursor.execute("SELECT 1 FROM pg_database WHERE datname = 'FashionLab'")
        exists = cursor.fetchone()
        
        if not exists:
            # Crear la base de datos si no existe
            cursor.execute("CREATE DATABASE \"FashionLab\"")
            print("Base de datos 'FashionLab' creada exitosamente")
        else:
            print("La base de datos 'FashionLab' ya existe")
            
        cursor.close()
        conn.close()
        return True
        
    except Exception as e:
        print(f"Error al crear la base de datos: {e}")
        return False

if __name__ == "__main__":
    create_database()