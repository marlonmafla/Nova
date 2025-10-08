import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.settings import settings

async def update_products_with_images():
    """Actualizar productos existentes con rutas de imágenes reales"""
    
    # Mapeo de productos a imágenes
    product_images = {
        "Zapatillas Deportivas": {
            "imagen_principal": "http://localhost:5000/static/images/zapatillas-deportivas.svg",
            "imagenes": ["http://localhost:5000/static/images/zapatillas-deportivas.svg"]
        },
        "Falda Midi": {
            "imagen_principal": "http://localhost:5000/static/images/falda-midi.svg",
            "imagenes": ["http://localhost:5000/static/images/falda-midi.svg"]
        },
        "Pantalón Jeans Clásico": {
            "imagen_principal": "http://localhost:5000/static/images/pantalon-jeans.svg",
            "imagenes": ["http://localhost:5000/static/images/pantalon-jeans.svg"]
        },
        "Chaqueta de Cuero": {
            "imagen_principal": "http://localhost:5000/static/images/chaqueta-cuero.svg",
            "imagenes": ["http://localhost:5000/static/images/chaqueta-cuero.svg"]
        },
        "Vestido Elegante": {
            "imagen_principal": "http://localhost:5000/static/images/vestido-elegante.svg",
            "imagenes": ["http://localhost:5000/static/images/vestido-elegante.svg"]
        },
        "Camisa Formal": {
            "imagen_principal": "http://localhost:5000/static/images/camisa-formal.svg",
            "imagenes": ["http://localhost:5000/static/images/camisa-formal.svg"]
        }
    }
    
    # Conectar a MongoDB
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DB_NAME]
    products_collection = db["products"]
    
    try:
        # Obtener todos los productos
        products = await products_collection.find({}).to_list(length=None)
        
        print(f"Encontrados {len(products)} productos")
        
        for product in products:
            product_name = product.get("nombre")
            if product_name in product_images:
                image_data = product_images[product_name]
                
                # Actualizar el producto con las nuevas imágenes
                await products_collection.update_one(
                    {"_id": product["_id"]},
                    {
                        "$set": {
                            "imagen_principal": image_data["imagen_principal"],
                            "imagenes": image_data["imagenes"]
                        }
                    }
                )
                
                print(f"✅ Actualizado producto: {product_name}")
            else:
                print(f"⚠️  No se encontró imagen para: {product_name}")
        
        print("\n🎉 ¡Productos actualizados exitosamente!")
        
    except Exception as e:
        print(f"❌ Error actualizando productos: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(update_products_with_images())