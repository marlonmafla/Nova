from beanie import Document
from pydantic import Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from bson import ObjectId


class Role(Document):
    id_rol: Optional[int] = None
    nombre: str = Field(..., max_length=40)
    estado: bool = Field(default=True)
    descripcion: Optional[str] = Field(None, max_length=100)
    createat: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updateat: Optional[datetime] = Field(default_factory=datetime.utcnow)
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={
            ObjectId: str,
            datetime: lambda v: v.isoformat()
        }
    )
    
    class Settings:
        name = "roles"