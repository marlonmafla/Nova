from beanie import Document, Indexed
from pydantic import Field, ConfigDict, EmailStr
from typing import Optional
from datetime import datetime
from bson import ObjectId


class User(Document):
    id_usuario: Optional[int] = None
    username: str = Field(..., max_length=40)
    correo: Indexed(EmailStr, unique=True) = Field(..., max_length=40)
    clave: str = Field(..., max_length=255)
    estado: bool = Field(default=True)
    id_rol: Optional[ObjectId] = None
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )
    
    class Settings:
        name = "usuarios"