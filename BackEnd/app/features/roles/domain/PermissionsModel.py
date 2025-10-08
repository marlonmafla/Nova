# Pydantic
from pydantic import BaseModel

class PermissionsModel(BaseModel):
    id_permiso: int
    nombre: str
    
    class Config:
        from_attributes = True
        