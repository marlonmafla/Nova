import asyncio

from app.core.database import connect_to_mongo, close_mongo_connection
from app.features.categories.domain.Category import Category


async def main():
    await connect_to_mongo()
    # Elimina todas las categorías de la colección
    await Category.delete_all()
    await close_mongo_connection()


if __name__ == "__main__":
    asyncio.run(main())