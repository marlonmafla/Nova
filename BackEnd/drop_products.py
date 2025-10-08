import asyncio
from app.core.database import get_database, connect_to_mongo

async def drop_products():
    await connect_to_mongo()
    db = await get_database()
    result = await db.products.delete_many({})
    print(f"Dropped {result.deleted_count} products")

if __name__ == "__main__":
    asyncio.run(drop_products())