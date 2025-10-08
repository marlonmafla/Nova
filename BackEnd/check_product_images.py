import asyncio
import os
import sys

# Add the project root to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import connect_to_mongo, get_database
from app.features.products.domain.Product import Product

async def check_product_images():
    """Check the actual image data stored in the database"""
    try:
        # Connect to database
        await connect_to_mongo()
        
        # Get first few products
        products = await Product.find_all().limit(3).to_list()
        
        print(f"Found {len(products)} products")
        
        for i, product in enumerate(products):
            print(f"\n--- Product {i+1} ---")
            print(f"ID: {product.id}")
            print(f"Nombre: {product.nombre}")
            print(f"Referencia: {product.referencia}")
            print(f"Imagen Principal: {product.imagen_principal}")
            print(f"Imagen Principal Type: {type(product.imagen_principal)}")
            print(f"Imagenes: {product.imagenes}")
            print(f"Imagenes Type: {type(product.imagenes)}")
            if product.imagenes:
                print(f"First Image: {product.imagenes[0] if len(product.imagenes) > 0 else 'None'}")
                print(f"Number of Images: {len(product.imagenes)}")
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(check_product_images())