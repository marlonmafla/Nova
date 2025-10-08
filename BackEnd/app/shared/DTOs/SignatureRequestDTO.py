# Python
from typing import Optional
# Pydantic
from pydantic import BaseModel, Field


class SignatureRequest(BaseModel):
    folder: str = Field(...)
    public_id: Optional[str] = None
