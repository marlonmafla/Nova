import sys
import os

# Agregar el directorio raíz al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import sync_engine
from sqlalchemy import text

def verify_all_tables():
    """Verificar que todas las tablas del modelo FashionLab se crearon correctamente"""
    
    # Lista de todas las tablas esperadas según el modelo FashionLab
    expected_tables = [
        'codigosrecuperacion',
        'permisos',
        'roles',
        'usuarios',
        'roles_permisos',
        'categoria_productos',
        'marcas',
        'tallas',
        'colores',
        'productos',
        'avatar_productos',
        'productos_tallas_colores',
        'proveedores',
        'compras',
        'compra_productos',
        'clientes',
        'ventas',
        'venta_productos',
        'metodos_pago',
        'transferencias',
        'abonos',
        'devoluciones',
        'devolucion_productos'
    ]
    
    try:
        with sync_engine.connect() as conn:
            # Obtener todas las tablas existentes
            result = conn.execute(text("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public' 
                ORDER BY table_name;
            """))
            
            existing_tables = [row[0] for row in result]
            
            print(f"📋 Tablas existentes ({len(existing_tables)} total):")
            for table in existing_tables:
                print(f"  ✅ {table}")
            
            # Verificar tablas faltantes
            missing_tables = set(expected_tables) - set(existing_tables)
            if missing_tables:
                print(f"\n❌ Tablas faltantes ({len(missing_tables)}):")
                for table in missing_tables:
                    print(f"  - {table}")
            else:
                print(f"\n✅ ¡Todas las tablas esperadas están presentes!")
            
            # Verificar tablas extra
            extra_tables = set(existing_tables) - set(expected_tables)
            if extra_tables:
                print(f"\n⚠️ Tablas adicionales ({len(extra_tables)}):")
                for table in extra_tables:
                    print(f"  + {table}")
            
            # Verificar algunos registros de ejemplo en tablas clave
            print(f"\n🔍 Verificando estructura de tablas clave:")
            
            # Verificar tabla productos
            if 'productos' in existing_tables:
                result = conn.execute(text("""
                    SELECT column_name, data_type, is_nullable
                    FROM information_schema.columns 
                    WHERE table_name = 'productos' 
                    ORDER BY ordinal_position;
                """))
                
                print(f"\n  📦 Estructura de 'productos':")
                for row in result:
                    nullable = "NULL" if row[2] == "YES" else "NOT NULL"
                    print(f"    - {row[0]}: {row[1]} ({nullable})")
            
            # Verificar tabla usuarios
            if 'usuarios' in existing_tables:
                result = conn.execute(text("""
                    SELECT column_name, data_type, is_nullable
                    FROM information_schema.columns 
                    WHERE table_name = 'usuarios' 
                    ORDER BY ordinal_position;
                """))
                
                print(f"\n  👤 Estructura de 'usuarios':")
                for row in result:
                    nullable = "NULL" if row[2] == "YES" else "NOT NULL"
                    print(f"    - {row[0]}: {row[1]} ({nullable})")
            
            # Verificar enums
            print(f"\n🏷️ Verificando tipos enum:")
            result = conn.execute(text("""
                SELECT typname 
                FROM pg_type 
                WHERE typtype = 'e' 
                ORDER BY typname;
            """))
            
            enums = [row[0] for row in result]
            expected_enums = [
                'enum_tipo_documento',
                'enum_estado_compras',
                'enum_tipo_venta',
                'enum_estado_ventas',
                'enum_estado_abonos',
                'enum_tipo_pago',
                'enum_estado_devoluciones'
            ]
            
            for enum in enums:
                status = "✅" if enum in expected_enums else "⚠️"
                print(f"  {status} {enum}")
            
            missing_enums = set(expected_enums) - set(enums)
            if missing_enums:
                print(f"\n❌ Enums faltantes:")
                for enum in missing_enums:
                    print(f"  - {enum}")
            
            print(f"\n🎉 Verificación completada!")
            print(f"   - Tablas: {len(existing_tables)}/{len(expected_tables)}")
            print(f"   - Enums: {len(enums)}/{len(expected_enums)}")
            
            if not missing_tables and not missing_enums:
                print(f"   ✅ ¡Base de datos FashionLab lista para usar!")
            else:
                print(f"   ⚠️ Hay elementos faltantes que necesitan atención")
                
    except Exception as e:
        print(f"❌ Error al verificar las tablas: {e}")

if __name__ == "__main__":
    verify_all_tables()