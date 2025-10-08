import asyncio
import sys
import os

# Agregar el directorio raíz al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.core.settings import settings
from app.features.products.domain.Product import Product

async def fix_null_product_codes():
    """Corrige productos con codigo_producto null en la base de datos MongoDB"""
    try:
        # Conectar a MongoDB
        client = AsyncIOMotorClient(settings.MONGODB_URL)
        
        # Inicializar Beanie
        await init_beanie(
            database=client[settings.DB_NAME],
            document_models=[Product]
        )
        
        # Buscar todos los productos
        productos = await Product.find_all().to_list()
        
        print(f'Encontrados {len(productos)} productos en total')
        
        # Mostrar algunos productos para verificar la estructura
        for i, producto in enumerate(productos[:5]):
            print(f'Producto {i+1}:')
            print(f'  id: {producto.id}')
            print(f'  codigo_producto: {producto.codigo_producto}')
            print(f'  referencia: {producto.referencia}')
            print(f'  nombre: {producto.nombre}')
            print(f'  descripcion: {producto.descripcion}')
            print('---')
        
        # Verificar si hay productos con problemas específicos
        problematic_products = []
        for producto in productos:
            if producto.codigo_producto is None:
                problematic_products.append(producto)
        
        if problematic_products:
            print(f'Encontrados {len(problematic_products)} productos con codigo_producto null')
            for producto in problematic_products:
                print(f'  - {producto.nombre} (id: {producto.id})')
                
                # Generar código basado en referencia o nombre
                if producto.referencia:
                    nuevo_codigo = producto.referencia
                else:
                    # Generar código único basado en el nombre
                    nombre_limpio = ''.join(c for c in producto.nombre if c.isalnum())[:10].upper()
                    nuevo_codigo = f'{nombre_limpio}-{str(producto.id)[-8:].upper()}'
                
                # Actualizar el producto
                producto.codigo_producto = nuevo_codigo
                await producto.save()
                print(f'    Actualizado con código: {nuevo_codigo}')
        else:
            print('No se encontraron productos con codigo_producto null')
        
        # Cerrar conexión
        client.close()
        print('Proceso completado')
        
    except Exception as e:
        print(f'Error: {e}')
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(fix_null_product_codes())