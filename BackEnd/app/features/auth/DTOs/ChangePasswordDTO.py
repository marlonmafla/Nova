from pydantic import BaseModel

class ChangePasswordDTO(BaseModel):
    token: str
    nueva_clave: str
