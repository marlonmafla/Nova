import asyncio
import os
import sys

# Add the project root to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import connect_to_mongo, get_database
from app.features.products.domain.Product import Product

async def fix_all_product_images():
    """Fix all product images to use SVG paths"""
    try:
        # Connect to database
        await connect_to_mongo()
        
        # Get all products
        products = await Product.find_all().to_list()
        
        print(f"Found {len(products)} products to update")
        
        # Base URL for images
        base_url = "http://localhost:5000/static/images"
        
        # Mapping of product names to image files
        image_mapping = {
            "Camiseta Básica FashionLab": "camiseta-basica.svg",
            "Jeans Clásicos": "jeans-clasicos.svg", 
            "Vestido Elegante": "vestido-elegante.svg",
            "Zapatillas Deportivas": "zapatillas-deportivas.svg",
            "Chaqueta de Cuero": "chaqueta-cuero.svg",
            "Falda Midi": "falda-midi.svg",
            "Pantalón Formal": "pantalon-formal.svg",
            "Camisa Casual": "camisa-casual.svg",
            "Blusa Floral": "blusa-floral.svg",
            "Shorts Deportivos": "shorts-deportivos.svg",
            "Abrigo de Invierno": "abrigo-invierno.svg",
            "Sudadera con Capucha": "sudadera-capucha.svg",
            "Pantalón Deportivo": "pantalon-deportivo.svg",
            "Camisa Formal": "camisa-formal.svg"
        }
        
        updated_count = 0
        
        for product in products:
            # Get image filename based on product name or use a generic one
            if product.nombre in image_mapping:
                image_filename = image_mapping[product.nombre]
            else:
                # Create a generic filename based on product name
                safe_name = product.nombre.lower().replace(" ", "-").replace("á", "a").replace("é", "e").replace("í", "i").replace("ó", "o").replace("ú", "u")
                image_filename = f"{safe_name}.svg"
            
            # Create full image URL
            image_url = f"{base_url}/{image_filename}"
            
            # Update the product
            product.imagen_principal = image_url
            product.imagenes = [image_url]
            
            # Save the updated product
            await product.save()
            updated_count += 1
            
            print(f"Updated {product.nombre}: {image_url}")
        
        print(f"\nSuccessfully updated {updated_count} products with SVG image paths")
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(fix_all_product_images())