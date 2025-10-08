# Shared
from app.shared.exceptions.general.AssociationMissingException import AssociationMissingException


class RolAssociationMissingException(AssociationMissingException):
    def __init__(self):
        super().__init__(detail=f"No se pueden cargar los permisos del rol")
