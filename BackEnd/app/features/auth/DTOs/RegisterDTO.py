from pydantic import BaseModel, EmailStr

class RegisterDTO(BaseModel):
    username: str
    correo: EmailStr
    clave: str