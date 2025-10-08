import asyncio
from app.core.database import connect_to_mongo, close_mongo_connection
from app.features.Brands.domain.Brand import Brand

async def clean_brands():
    """Limpiar la colección de marcas"""
    try:
        await connect_to_mongo()
        print("Conectado a la base de datos")
        
        # Eliminar todas las marcas
        await Brand.delete_all()
        print("✅ Colección brands limpiada")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        await close_mongo_connection()
        print("Conexión cerrada")

if __name__ == "__main__":
    asyncio.run(clean_brands())