# MongoDB
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from contextlib import asynccontextmanager
# SQLAlchemy (opcional para compatibilidad legada)
try:
    from sqlalchemy.ext.declarative import declarative_base
    from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
    from sqlalchemy.orm import sessionmaker
    SQLALCHEMY_AVAILABLE = True
except Exception:
    # Si no está instalado, continuar sólo con MongoDB
    declarative_base = lambda: None
    AsyncSession = None
    create_async_engine = None
    sessionmaker = None
    SQLALCHEMY_AVAILABLE = False
# Core
from app.core.settings import settings

# SQLAlchemy Base for legacy models
Base = declarative_base() if SQLALCHEMY_AVAILABLE else None

# SQLAlchemy engine and session (for legacy compatibility)
engine = None
async_session = None

def init_sqlalchemy():
    """Inicializa SQLAlchemy sólo si está disponible y configurado"""
    if not SQLALCHEMY_AVAILABLE:
        return
    global engine, async_session
    if hasattr(settings, 'DATABASE_URL') and create_async_engine and sessionmaker:
        engine = create_async_engine(settings.DATABASE_URL)
        async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

async def get_db():
    """Get SQLAlchemy database session (for legacy compatibility)"""
    if async_session is None and SQLALCHEMY_AVAILABLE:
        init_sqlalchemy()
    
    if async_session and SQLALCHEMY_AVAILABLE:
        async with async_session() as session:
            yield session
    else:
        # Fallback to None if no SQLAlchemy configured
        yield None

# Cliente de MongoDB
client: AsyncIOMotorClient = None

async def get_database():
    """Obtiene la base de datos MongoDB"""
    return client[settings.DB_NAME]

async def connect_to_mongo():
    """Conecta a MongoDB"""
    global client
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    
    # Inicializar Beanie con los modelos
    from app.features.users.domain.User import User
    from app.features.roles.domain.Role import Role
    from app.features.categories.domain.Category import Category
    from app.features.products.domain.Product import Product
    from app.features.Brands.domain.Brand import Brand
    from app.features.sizes.domain.Size import Size
    from app.features.colors.domain.Color import Color
    
    await init_beanie(
        database=client[settings.DB_NAME],
        document_models=[User, Role, Category, Product, Brand, Size, Color]
    )

async def close_mongo_connection():
    """Cierra la conexión a MongoDB"""
    global client
    if client:
        client.close()

# Context manager para lifespan de la app
@asynccontextmanager
async def lifespan(app):
    # Conectar a MongoDB al iniciar
    await connect_to_mongo()
    yield
    # Cerrar conexión al terminar
    await close_mongo_connection()