import psycopg2
from app.core.settings import settings

def create_tables():
    conn = None
    cursor = None
    
    try:
        # Conexión usando las configuraciones del proyecto
        conn = psycopg2.connect(
            host=settings.DB_HOST,
            port=settings.DB_PORT,
            user=settings.DB_USER,
            password=settings.DB_PASSWORD,
            dbname=settings.DB_NAME
        )
        conn.autocommit = True
        cursor = conn.cursor()
        
        print("Creando tablas con nombres en español...")
        
        # Crear enums primero
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_tipo_documento AS ENUM ('NIT', 'CC', 'CE', 'RC', 'PAS', 'PRC');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_estado_compras AS ENUM ('Realizada', 'Anulada');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_tipo_venta AS ENUM ('Directa', 'Pedido', 'A_Credito');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_estado_ventas AS ENUM ('Realizada', 'Anulada', 'Pendiente', 'En_Preparacion', 'Por_Recoger', 'Por_Pagar', 'Pagado', 'Devuelta');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_estado_abonos AS ENUM ('Pendiente', 'Aprobado', 'Rechazado', 'Anulado');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_tipo_pago AS ENUM ('Efectivo', 'Transferencia', 'Nota_Credito');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        cursor.execute("""
        DO $$ BEGIN
            CREATE TYPE enum_estado_devoluciones AS ENUM ('Realizada', 'Anulada');
        EXCEPTION
            WHEN duplicate_object THEN null;
        END $$;
        """)
        
        # Crear tabla de códigos de recuperación
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS codigosrecuperacion (
            id_sesion BIGSERIAL PRIMARY KEY,
            correo VARCHAR(40) NOT NULL,
            codigo INTEGER NOT NULL,
            usado BOOLEAN NOT NULL DEFAULT FALSE,
            createat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            expiresin TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)
        
        # Crear tabla de permisos
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS permisos (
            id_permiso BIGSERIAL PRIMARY KEY,
            nombre VARCHAR(40) NOT NULL UNIQUE
        )
        """)
        
        # Crear tabla de roles
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS roles (
            id_rol BIGSERIAL PRIMARY KEY,
            nombre VARCHAR(40) NOT NULL UNIQUE,
            estado BOOLEAN NOT NULL DEFAULT TRUE,
            descripcion VARCHAR(100),
            createat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updateat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)
        
        # Crear tabla de roles_permisos
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS roles_permisos (
            id_rol_permisos BIGSERIAL PRIMARY KEY,
            id_rol BIGINT REFERENCES roles(id_rol),
            id_permiso BIGINT REFERENCES permisos(id_permiso)
        )
        """)
        
        # Crear tabla de usuarios
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS usuarios (
            id_usuario BIGSERIAL PRIMARY KEY,
            username VARCHAR(40) NOT NULL UNIQUE,
            correo VARCHAR(40) NOT NULL UNIQUE,
            clave VARCHAR(255) NOT NULL,
            estado BOOLEAN NOT NULL DEFAULT TRUE,
            id_rol BIGINT REFERENCES roles(id_rol)
        )
        """)
        
        # Crear tabla de categorías de productos
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS categoria_productos (
            codigo_categoria BIGSERIAL PRIMARY KEY,
            nombre VARCHAR(40) NOT NULL UNIQUE,
            estado BOOLEAN NOT NULL DEFAULT TRUE
        )
        """)
        
        # Crear tabla de marcas
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS marcas (
            codigo_marca BIGSERIAL PRIMARY KEY,
            nombre VARCHAR(40) NOT NULL UNIQUE
        )
        """)
        
        # Crear tabla de tallas
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS tallas (
            codigo_talla BIGSERIAL PRIMARY KEY,
            medida VARCHAR(40) NOT NULL UNIQUE
        )
        """)
        
        # Crear tabla de colores
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS colores (
            codigo_color BIGSERIAL PRIMARY KEY,
            codigo_hexadecimal VARCHAR(40) NOT NULL UNIQUE,
            nombre VARCHAR(40) NOT NULL UNIQUE
        )
        """)
        
        # Crear tabla de productos
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS productos (
            codigo_producto BIGSERIAL PRIMARY KEY,
            referencia VARCHAR(40),
            nombre VARCHAR(40) NOT NULL,
            precio_unitario NUMERIC(10, 2) NOT NULL,
            margen_detail INTEGER NOT NULL DEFAULT 20,
            margen_mayorista INTEGER NOT NULL DEFAULT 14,
            estado BOOLEAN NOT NULL DEFAULT TRUE,
            codigo_categoria BIGINT REFERENCES categoria_productos(codigo_categoria),
            codigo_marca BIGINT REFERENCES marcas(codigo_marca)
        )
        """)
        
        print("Tablas creadas exitosamente con nombres en español.")
        
    except Exception as e:
        print(f"Error al crear las tablas: {e}")
    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()

if __name__ == "__main__":
    create_tables()