from pydantic import BaseModel, EmailStr


class LoginDTO(BaseModel):
    correo: EmailStr
    clave: str