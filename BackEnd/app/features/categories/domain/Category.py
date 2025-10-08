from beanie import Document
from pydantic import Field, ConfigDict
from typing import Optional
from bson import ObjectId


class Category(Document):
    codigo_categoria: Optional[int] = None
    nombre: str = Field(..., max_length=40)
    descripcion_ca: Optional[str] = ""
    estado: bool = Field(default=True)
    
    model_config = ConfigDict(
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )
    
    class Settings:
        name = "categoria_productos"