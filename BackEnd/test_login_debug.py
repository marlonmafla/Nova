import asyncio
import sys
import os
import traceback
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext

# Agregar el directorio del proyecto al path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.features.auth.domain.User import User, UserState, UserRole
from app.features.auth.infrastructure.AuthRepository import AuthRepository
from app.core.database import connect_to_mongo

async def test_login_debug():
    """Prueba el login con debugging detallado"""
    try:
        print("🔧 Iniciando test de login con debugging...")
        
        # Conectar a la base de datos
        await connect_to_mongo()
        print("✅ Base de datos conectada")
        
        # Crear instancia del repositorio
        auth_repo = AuthRepository()
        print("✅ AuthRepository creado")
        
        # Datos de prueba
        email = "test@fashionlab.com"
        password = "test123"
        
        print(f"📧 Probando login con: {email}")
        
        # Verificar que el usuario existe
        user = await auth_repo.obtener_usuario_por_correo(email)
        if not user:
            print("❌ Usuario no encontrado")
            return
        
        print(f"✅ Usuario encontrado: {user.nombre}")
        print(f"   - Estado: {user.estado}")
        print(f"   - Verificado: {user.verificado}")
        print(f"   - Bloqueado hasta: {user.bloqueado_hasta}")
        print(f"   - Intentos fallidos: {user.intentos_fallidos}")
        
        # Verificar contraseña manualmente
        pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
        password_valid = pwd_context.verify(password, user.clave)
        print(f"   - Contraseña válida: {password_valid}")
        
        # Verificar si puede iniciar sesión
        puede_login = user.puede_iniciar_sesion()
        print(f"   - Puede iniciar sesión: {puede_login}")
        
        # Intentar login
        print("\n🔐 Intentando login...")
        result = await auth_repo.login_user(email, password)
        
        if result:
            print("✅ Login exitoso!")
            print(f"   - Access Token: {result['access_token'][:50]}...")
            print(f"   - Refresh Token: {result['refresh_token'][:50]}...")
            print(f"   - Token Type: {result['token_type']}")
            print(f"   - Usuario: {result['user']['nombre']}")
        else:
            print("❌ Login falló")
            
    except Exception as e:
        print(f"❌ Error durante el test: {str(e)}")
        print("📋 Traceback completo:")
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(test_login_debug())