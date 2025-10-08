import psycopg2
from app.core.settings import settings

def create_productos_table():
    """Crea solo la tabla productos que necesita la aplicación"""
    conn = None
    cursor = None
    
    try:
        # Conectar a la base de datos
        conn = psycopg2.connect(
            host=settings.DB_HOST,
            port=settings.DB_PORT,
            database=settings.DB_NAME,
            user=settings.DB_USER,
            password=settings.DB_PASSWORD
        )
        conn.autocommit = True
        cursor = conn.cursor()
        
        print("Creando tabla productos...")
        
        # Crear tabla productos básica
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS productos (
            codigo_producto BIGSERIAL PRIMARY KEY,
            referencia VARCHAR(40),
            nombre VARCHAR(40) NOT NULL,
            precio_unitario NUMERIC(10, 2) NOT NULL,
            margen_detail INTEGER NOT NULL DEFAULT 20,
            margen_mayorista INTEGER NOT NULL DEFAULT 14,
            estado BOOLEAN NOT NULL DEFAULT TRUE
        )
        """)
        
        print("Tabla productos creada exitosamente.")
        
        # Insertar algunos productos de ejemplo
        cursor.execute("""
        INSERT INTO productos (referencia, nombre, precio_unitario) 
        VALUES 
            ('REF001', 'Camiseta Básica', 25000.00),
            ('REF002', 'Pantalón Jean', 85000.00),
            ('REF003', 'Zapatos Deportivos', 120000.00)
        ON CONFLICT DO NOTHING
        """)
        
        print("Productos de ejemplo insertados.")
        
    except Exception as e:
        print(f"Error: {e}")
    
    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

if __name__ == "__main__":
    create_productos_table()