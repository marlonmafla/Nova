# FastAPI
from fastapi import status
# Shared
from app.shared.exceptions.relations.EntityHasRelationsException import EntityHasRelationsException


class RolHasUsersException(EntityHasRelationsException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_409_CONFLICT, detail=f"El rol tiene usuarios asociados")
