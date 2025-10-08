# Uvicorn
import uvicorn
# FastAPI
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
# Settings
from app.core.settings import settings
# Database
from app.core.database import lifespan
# Shared
from app.shared.exceptions.AppException import AppException
# CloudinaryService
from app.shared.services import SignUploadService
# ProvidersRouter
from app.features.providers.presentation import ProvidersRouter
# PurchasesRouter
from app.features.purchases.presentation import PurchasesRouter
# SalesRouter
from app.features.sales.presentation import SalesRouter
# PaymentsRouter
from app.features.payments.presentation import PaymentsRouter
# RefundsRouter
from app.features.refunds.presentation import RefundsRouter
# UsersRouter
from app.features.users.presentation import UsersRouter
# RolesRouter
from app.features.roles.presentation import RolesRouter
# AuthRouter (se incluye condicionalmente si SQLAlchemy y DATABASE_URL están disponibles)
try:
    from app.core import database as _db
    from app.features.auth.presentation import AuthRouter as _AuthRouter
    _ENABLE_AUTH = bool(getattr(settings, 'DATABASE_URL', None)) and getattr(_db, 'SQLALCHEMY_AVAILABLE', False)
except Exception:
    _ENABLE_AUTH = False
# LaserAuthRouter - SISTEMA ÉPICO DE PISTOLA LÁSER
# from app.features.auth.presentation import LaserAuthRouter
# AI Assistant Router - IA FASHION ASSISTANT
# from app.features.ai_assistant.presentation import AIAssistantRouter
# ProductsRouter
from app.features.products.presentation import ProductsRouter
# CategoriesRouter
from app.features.categories.presentation import CategoriesRouter
# BrandsRouter
from app.features.Brands.presentation import BrandsRouter
# SizesRouter
from app.features.sizes.presentation import SizesRouter
# ColorsRouter
from app.features.colors.presentation import ColorsRouter
# ProductsSizesColorsRouter
from app.features.productssizescolors.presentation import ProductsSizesColorsRouter
# ClientsRouter
from app.features.clients.presentation import ClientsRouter


app = FastAPI(lifespan=lifespan)

# Configurar archivos estáticos
app.mount("/static", StaticFiles(directory="static"), name="static")

# Configuración CORS (con valores por defecto para desarrollo)
allowed_origins = settings.ALLOWED_ORIGINS or [
    "http://localhost:3001",
    "http://localhost:3002",
    "http://127.0.0.1:3001",
    "http://127.0.0.1:3002",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rutas de cloudinary
app.include_router(SignUploadService.router, prefix="/api/v1", tags=["Cloudinary"])
# Rutas de proveedores
app.include_router(ProvidersRouter.router, prefix="/api/v1/providers", tags=["Providers"])
# Rutas de compras
app.include_router(PurchasesRouter.router, prefix="/api/v1/purchases", tags=["Purchases"])
# Ruta para ventas
app.include_router(SalesRouter.router, prefix="/api/v1/sales", tags=["Sales"])
# Rutas de abonos
app.include_router(PaymentsRouter.router, prefix="/api/v1/payments", tags=["Payments"])
# Rutas de devoluciones
app.include_router(RefundsRouter.router, prefix="/api/v1/refunds", tags=["Refunds"])
# Rutas de usuarios
app.include_router(UsersRouter.router, prefix="/api/v1/users", tags=["Users"])
# Rutas de roles
app.include_router(RolesRouter.router, prefix="/api/v1/roles", tags=["Roles"])
if _ENABLE_AUTH:
    app.include_router(_AuthRouter.router, prefix="/api/v1/auth", tags=["Auth"])
# Rutas de laser auth - SISTEMA ÉPICO DE PISTOLA LÁSER 🔫
# app.include_router(LaserAuthRouter.router, prefix="/api/v1/laser-auth", tags=["Laser Auth"])
# Rutas de AI Assistant - IA FASHION ASSISTANT 🤖
# app.include_router(AIAssistantRouter.router, prefix="/api/v1/ai-assistant", tags=["AI Assistant"])
# Rutas de productos
app.include_router(ProductsRouter.router, prefix="/api/v1/products", tags=["Products"])
# Rutas de categorias
app.include_router(CategoriesRouter.router, prefix="/api/v1/categories", tags=["Categories"])
# Rutas de marcas
app.include_router(BrandsRouter.router, prefix="/api/v1/brands", tags=["Brands"])
# Rutas de tallas
app.include_router(SizesRouter.router, prefix="/api/v1/sizes", tags=["Sizes"])
# Rutas de colores
app.include_router(ColorsRouter.router, prefix="/api/v1/colors", tags=["Colors"])
# Rutas de marcas
app.include_router(ProductsSizesColorsRouter.router, prefix="/api/v1/productssizecolors", tags=["ProductsSizesColors"])
# Ruta de clientes
app.include_router(ClientsRouter.router, prefix="/api/v1/clients", tags=["Clients"])


# Manejo global de las excepciones
@app.exception_handler(AppException)
async def app_exception_handler(request: Request, exception: AppException):
    return JSONResponse(status_code=exception.status_code, content={
        "error": True,
        "message": exception.detail
    })


if __name__ == "__main__":
    uvicorn.run("main:app", port=5000, reload=True)