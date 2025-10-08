import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os

async def drop_brands_index():
    """Eliminar el índice problemático de la colección brands"""
    try:
        # Conectar a MongoDB
        client = AsyncIOMotorClient("mongodb://localhost:27017")
        db = client["Nova"]
        collection = db["brands"]
        
        print("Conectado a MongoDB")
        
        # Listar índices existentes
        indexes = await collection.list_indexes().to_list(length=None)
        print("Índices existentes:")
        for index in indexes:
            print(f"  - {index}")
        
        # Intentar eliminar el índice problemático
        try:
            await collection.drop_index("codigo_marca_1")
            print("✅ Índice codigo_marca_1 eliminado")
        except Exception as e:
            print(f"⚠️ No se pudo eliminar el índice: {e}")
        
        # Limpiar la colección
        result = await collection.delete_many({})
        print(f"✅ {result.deleted_count} documentos eliminados de brands")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        client.close()
        print("Conexión cerrada")

if __name__ == "__main__":
    asyncio.run(drop_brands_index())