import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

# Configuración de la conexión
DB_HOST = 'localhost'
DB_PORT = '5432'
DB_NAME = 'fashionlab'
DB_USER = 'postgres'
DB_PASSWORD = 'admin123'

def create_tables():
    print("Conectando a PostgreSQL...")
    
    # Conectar a la base de datos
    conn = psycopg2.connect(
        host=DB_HOST,
        port=DB_PORT,
        dbname=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD
    )
    
    # Configurar para autocommit
    conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
    
    # Crear un cursor
    cur = conn.cursor()
    
    try:
        # Crear tablas básicas para el sistema
        print("Creando tablas...")
        
        # Tabla de roles
        cur.execute("""
        CREATE TABLE IF NOT EXISTS roles (
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            description VARCHAR(255)
        )
        """)
        
        # Tabla de usuarios
        cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) NOT NULL UNIQUE,
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role_id INTEGER REFERENCES roles(id),
            is_active BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)
        
        # Tabla de categorías
        cur.execute("""
        CREATE TABLE IF NOT EXISTS categories (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description VARCHAR(255)
        )
        """)
        
        # Tabla de marcas
        cur.execute("""
        CREATE TABLE IF NOT EXISTS brands (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description VARCHAR(255)
        )
        """)
        
        # Tabla de colores
        cur.execute("""
        CREATE TABLE IF NOT EXISTS colors (
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            hex_code VARCHAR(7)
        )
        """)
        
        # Tabla de tallas
        cur.execute("""
        CREATE TABLE IF NOT EXISTS sizes (
            id SERIAL PRIMARY KEY,
            name VARCHAR(20) NOT NULL
        )
        """)
        
        # Tabla de productos
        cur.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT,
            price DECIMAL(10, 2) NOT NULL,
            category_id INTEGER REFERENCES categories(id),
            brand_id INTEGER REFERENCES brands(id),
            image_url VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)
        
        # Tabla de productos_tallas_colores
        cur.execute("""
        CREATE TABLE IF NOT EXISTS products_sizes_colors (
            id SERIAL PRIMARY KEY,
            product_id INTEGER REFERENCES products(id),
            size_id INTEGER REFERENCES sizes(id),
            color_id INTEGER REFERENCES colors(id),
            stock INTEGER DEFAULT 0,
            UNIQUE(product_id, size_id, color_id)
        )
        """)
        
        # Tabla de clientes
        cur.execute("""
        CREATE TABLE IF NOT EXISTS clients (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100),
            phone VARCHAR(20),
            address TEXT
        )
        """)
        
        # Tabla de proveedores
        cur.execute("""
        CREATE TABLE IF NOT EXISTS providers (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            contact_name VARCHAR(100),
            email VARCHAR(100),
            phone VARCHAR(20),
            address TEXT
        )
        """)
        
        # Tabla de compras
        cur.execute("""
        CREATE TABLE IF NOT EXISTS purchases (
            id SERIAL PRIMARY KEY,
            provider_id INTEGER REFERENCES providers(id),
            total DECIMAL(10, 2) NOT NULL,
            date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            user_id INTEGER REFERENCES users(id)
        )
        """)
        
        # Tabla de ventas
        cur.execute("""
        CREATE TABLE IF NOT EXISTS sales (
            id SERIAL PRIMARY KEY,
            client_id INTEGER REFERENCES clients(id),
            total DECIMAL(10, 2) NOT NULL,
            date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            user_id INTEGER REFERENCES users(id)
        )
        """)
        
        # Tabla de pagos
        cur.execute("""
        CREATE TABLE IF NOT EXISTS payments (
            id SERIAL PRIMARY KEY,
            sale_id INTEGER REFERENCES sales(id),
            amount DECIMAL(10, 2) NOT NULL,
            payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            payment_method VARCHAR(50)
        )
        """)
        
        # Tabla de devoluciones
        cur.execute("""
        CREATE TABLE IF NOT EXISTS refunds (
            id SERIAL PRIMARY KEY,
            sale_id INTEGER REFERENCES sales(id),
            reason TEXT,
            refund_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            amount DECIMAL(10, 2) NOT NULL
        )
        """)
        
        print("¡Tablas creadas exitosamente!")
        
    except Exception as e:
        print(f"Error al crear las tablas: {e}")
    
    finally:
        # Cerrar cursor y conexión
        cur.close()
        conn.close()
        print("Conexión cerrada.")

if __name__ == "__main__":
    create_tables()