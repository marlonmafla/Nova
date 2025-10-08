from pydantic import BaseModel, EmailStr

class VerifyCodeDTO(BaseModel):
    correo: EmailStr
    codigo: int
