import sys
import os

# Agregar el directorio raíz al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import sync_engine, Base
from sqlalchemy import text

def create_tables_ordered():
    """Crear tablas en el orden correcto para evitar problemas de dependencias"""
    try:
        print("Iniciando creación de tablas en orden...")
        
        with sync_engine.connect() as conn:
            # Crear enums primero
            print("Creando enums...")
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_tipo_documento AS ENUM ('NIT', 'CC', 'CE', 'RC', 'PAS', 'PRC');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_estado_compras AS ENUM ('Realizada', 'Anulada');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_tipo_venta AS ENUM ('Directa', 'Pedido', 'A_Credito');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_estado_ventas AS ENUM ('Realizada', 'Anulada', 'Pendiente', 'En_Preparacion', 'Por_Recoger', 'Por_Pagar', 'Pagado', 'Devuelta');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_estado_abonos AS ENUM ('Pendiente', 'Aprobado', 'Rechazado', 'Anulado');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_tipo_pago AS ENUM ('Efectivo', 'Transferencia', 'Nota_Credito');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.execute(text("""
                DO $$ BEGIN
                    CREATE TYPE enum_estado_devoluciones AS ENUM ('Realizada', 'Anulada');
                EXCEPTION
                    WHEN duplicate_object THEN null;
                END $$;
            """))
            
            conn.commit()
            
            # Crear tablas independientes primero
            print("Creando tablas independientes...")
            
            # Tabla de códigos de recuperación
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS codigosrecuperacion (
                    id_sesion BIGSERIAL PRIMARY KEY,
                    correo VARCHAR(40) NOT NULL,
                    codigo INTEGER NOT NULL,
                    usado BOOLEAN NOT NULL DEFAULT false,
                    createat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    expiresin TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """))
            
            # Tabla de permisos
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS permisos (
                    id_permiso BIGSERIAL PRIMARY KEY,
                    nombre VARCHAR(40) NOT NULL UNIQUE
                );
            """))
            
            # Tabla de roles
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS roles (
                    id_rol BIGSERIAL PRIMARY KEY,
                    nombre VARCHAR(40) NOT NULL UNIQUE,
                    estado BOOLEAN NOT NULL DEFAULT true,
                    descripcion VARCHAR(100),
                    createat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updateat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """))
            
            # Tabla de usuarios (depende de roles)
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS usuarios (
                    id_usuario BIGSERIAL PRIMARY KEY,
                    username VARCHAR(40) NOT NULL UNIQUE,
                    correo VARCHAR(40) NOT NULL UNIQUE,
                    clave VARCHAR(255) NOT NULL,
                    estado BOOLEAN NOT NULL DEFAULT true,
                    id_rol BIGINT NOT NULL,
                    FOREIGN KEY(id_rol) REFERENCES roles (id_rol)
                );
            """))
            
            # Tabla de roles_permisos (depende de roles y permisos)
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS roles_permisos (
                    id_rol_permisos BIGSERIAL PRIMARY KEY,
                    id_rol BIGINT NOT NULL,
                    id_permiso BIGINT NOT NULL,
                    FOREIGN KEY(id_rol) REFERENCES roles (id_rol),
                    FOREIGN KEY(id_permiso) REFERENCES permisos (id_permiso)
                );
            """))
            
            # Tablas de productos
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS categoria_productos (
                    codigo_categoria BIGSERIAL PRIMARY KEY,
                    nombre VARCHAR(40) NOT NULL UNIQUE,
                    estado BOOLEAN NOT NULL DEFAULT true
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS marcas (
                    codigo_marca BIGSERIAL PRIMARY KEY,
                    nombre VARCHAR(40) NOT NULL UNIQUE
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS tallas (
                    codigo_talla BIGSERIAL PRIMARY KEY,
                    medida VARCHAR(40) NOT NULL UNIQUE
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS colores (
                    codigo_color BIGSERIAL PRIMARY KEY,
                    codigo_hexadecimal VARCHAR(40) NOT NULL UNIQUE,
                    nombre VARCHAR(40) NOT NULL UNIQUE
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS productos (
                    codigo_producto BIGSERIAL PRIMARY KEY,
                    referencia VARCHAR(40),
                    nombre VARCHAR(40) NOT NULL,
                    precio_unitario NUMERIC(10, 2) NOT NULL,
                    margen_detail INTEGER NOT NULL DEFAULT 20,
                    margen_mayorista INTEGER NOT NULL DEFAULT 14,
                    estado BOOLEAN NOT NULL DEFAULT true,
                    codigo_categoria BIGINT NOT NULL,
                    codigo_marca BIGINT NOT NULL,
                    FOREIGN KEY(codigo_categoria) REFERENCES categoria_productos (codigo_categoria),
                    FOREIGN KEY(codigo_marca) REFERENCES marcas (codigo_marca)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS avatar_productos (
                    codigo_avatar BIGSERIAL PRIMARY KEY,
                    url VARCHAR(255) NOT NULL,
                    codigo_producto BIGINT NOT NULL,
                    FOREIGN KEY(codigo_producto) REFERENCES productos (codigo_producto)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS productos_tallas_colores (
                    codigo_ptc BIGSERIAL PRIMARY KEY,
                    codigo_producto BIGINT NOT NULL,
                    codigo_talla BIGINT NOT NULL,
                    codigo_color BIGINT NOT NULL,
                    stock INTEGER NOT NULL,
                    FOREIGN KEY(codigo_producto) REFERENCES productos (codigo_producto),
                    FOREIGN KEY(codigo_talla) REFERENCES tallas (codigo_talla),
                    FOREIGN KEY(codigo_color) REFERENCES colores (codigo_color)
                );
            """))
            
            # Tablas de proveedores y compras
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS proveedores (
                    id_proveedor BIGSERIAL PRIMARY KEY,
                    tipo_persona VARCHAR(40) NOT NULL,
                    razon_social VARCHAR(40) NOT NULL UNIQUE,
                    tipo_documento enum_tipo_documento NOT NULL,
                    documento VARCHAR(20) NOT NULL UNIQUE,
                    contacto VARCHAR(40),
                    correo VARCHAR(40) NOT NULL UNIQUE,
                    telefono VARCHAR(20) NOT NULL,
                    pais VARCHAR(100) NOT NULL,
                    departamento VARCHAR(100) NOT NULL,
                    ciudad VARCHAR(100) NOT NULL,
                    direccion VARCHAR(100) NOT NULL,
                    estado BOOLEAN NOT NULL DEFAULT true
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS compras (
                    codigo_compra BIGSERIAL PRIMARY KEY,
                    fecha_compra TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    id_proveedor BIGINT NOT NULL,
                    estado enum_estado_compras NOT NULL DEFAULT 'Realizada',
                    total NUMERIC(10, 2),
                    FOREIGN KEY(id_proveedor) REFERENCES proveedores (id_proveedor)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS compra_productos (
                    codigo_compra_productos BIGSERIAL PRIMARY KEY,
                    codigo_compra BIGINT NOT NULL,
                    codigo_ptc BIGINT NOT NULL,
                    precio_unitario NUMERIC(10, 2) NOT NULL,
                    cantidad INTEGER NOT NULL,
                    subtotal NUMERIC(10, 2),
                    FOREIGN KEY(codigo_compra) REFERENCES compras (codigo_compra),
                    FOREIGN KEY(codigo_ptc) REFERENCES productos_tallas_colores (codigo_ptc)
                );
            """))
            
            # Tablas de clientes y ventas
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS clientes (
                    id_cliente BIGSERIAL PRIMARY KEY,
                    tipo_documento enum_tipo_documento NOT NULL,
                    documento VARCHAR(20) NOT NULL UNIQUE,
                    nombre VARCHAR(40) NOT NULL,
                    apellido VARCHAR(40) NOT NULL,
                    telefono VARCHAR(20) NOT NULL,
                    correo VARCHAR(40) NOT NULL UNIQUE,
                    estado BOOLEAN NOT NULL DEFAULT true,
                    avatar VARCHAR(255),
                    saldo NUMERIC(10, 2) DEFAULT 0,
                    cupo NUMERIC(10, 2) DEFAULT 0
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS ventas (
                    codigo_venta BIGSERIAL PRIMARY KEY,
                    id_cliente BIGINT NOT NULL,
                    fecha_venta TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    tipo_venta enum_tipo_venta NOT NULL,
                    estado enum_estado_ventas NOT NULL,
                    total NUMERIC(10, 2),
                    FOREIGN KEY(id_cliente) REFERENCES clientes (id_cliente)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS venta_productos (
                    codigo_venta_productos BIGSERIAL PRIMARY KEY,
                    codigo_venta BIGINT NOT NULL,
                    codigo_ptc BIGINT NOT NULL,
                    precio_unitario NUMERIC(10, 2) NOT NULL,
                    cantidad INTEGER NOT NULL,
                    subtotal NUMERIC(10, 2),
                    FOREIGN KEY(codigo_venta) REFERENCES ventas (codigo_venta),
                    FOREIGN KEY(codigo_ptc) REFERENCES productos_tallas_colores (codigo_ptc)
                );
            """))
            
            # Tablas de pagos
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS metodos_pago (
                    codigo_pago BIGSERIAL PRIMARY KEY,
                    codigo_venta BIGINT NOT NULL,
                    tipo_pago enum_tipo_pago NOT NULL,
                    total NUMERIC(10, 2) NOT NULL,
                    FOREIGN KEY(codigo_venta) REFERENCES ventas (codigo_venta)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS transferencias (
                    codigo_tranferencia BIGSERIAL PRIMARY KEY,
                    url VARCHAR(255) NOT NULL,
                    codigo_pago BIGINT NOT NULL,
                    FOREIGN KEY(codigo_pago) REFERENCES metodos_pago (codigo_pago)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS abonos (
                    codigo_abono BIGSERIAL PRIMARY KEY,
                    codigo_venta BIGINT NOT NULL,
                    fecha_abono TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    monto NUMERIC(10, 2) NOT NULL,
                    estado enum_estado_abonos NOT NULL,
                    FOREIGN KEY(codigo_venta) REFERENCES ventas (codigo_venta)
                );
            """))
            
            # Tablas de devoluciones
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS devoluciones (
                    codigo_devolucion BIGSERIAL PRIMARY KEY,
                    codigo_venta BIGINT NOT NULL,
                    fecha_devolucion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                    estado enum_estado_devoluciones NOT NULL DEFAULT 'Realizada',
                    total NUMERIC(10, 2),
                    FOREIGN KEY(codigo_venta) REFERENCES ventas (codigo_venta)
                );
            """))
            
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS devolucion_productos (
                    codigo_devolucion_productos BIGSERIAL PRIMARY KEY,
                    codigo_devolucion BIGINT NOT NULL,
                    codigo_venta_productos BIGINT NOT NULL,
                    precio_unitario NUMERIC(10, 2) NOT NULL,
                    cantidad INTEGER NOT NULL,
                    subtotal NUMERIC(10, 2),
                    FOREIGN KEY(codigo_devolucion) REFERENCES devoluciones (codigo_devolucion),
                    FOREIGN KEY(codigo_venta_productos) REFERENCES venta_productos (codigo_venta_productos)
                );
            """))
            
            conn.commit()
            
        print("✅ Todas las tablas se crearon exitosamente!")
        
        # Mostrar las tablas creadas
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
    create_tables_ordered()