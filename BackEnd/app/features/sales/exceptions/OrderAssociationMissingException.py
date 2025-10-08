# Shared
from app.shared.exceptions.general.AssociationMissingException import AssociationMissingException


class OrderAssociationMissingException(AssociationMissingException):
    def __init__(self):
        super().__init__(detail=f"No se pueden cargar los productos del pedido")
