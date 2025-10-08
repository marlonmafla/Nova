import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def drop_all_brands_indexes():
    """Eliminar todos los índices problemáticos de la colección brands"""
    try:
        # Conectar a MongoDB
        client = AsyncIOMotorClient("mongodb://localhost:27017")
        db = client["Nova"]
        collection = db["brands"]
        
        print("Conectado a MongoDB")
        
        # Limpiar completamente la colección
        result = await collection.delete_many({})
        print(f"✅ {result.deleted_count} documentos eliminados de brands")
        
        # Eliminar todos los índices excepto _id
        try:
            await collection.drop_indexes()
            print("✅ Todos los índices eliminados (excepto _id)")
        except Exception as e:
            print(f"⚠️ Error eliminando índices: {e}")
        
        # Listar índices restantes
        indexes = await collection.list_indexes().to_list(length=None)
        print("Índices restantes:")
        for index in indexes:
            print(f"  - {index}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        client.close()
        print("Conexión cerrada")

if __name__ == "__main__":
    asyncio.run(drop_all_brands_indexes())