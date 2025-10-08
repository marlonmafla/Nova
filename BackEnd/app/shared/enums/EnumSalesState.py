from enum import Enum


class EnumSalesState(str, Enum):
    Realizada = 'Realizada'
    Pendiente = 'Pendiente'
    En_Preparacion = 'En_Preparacion'
    Por_Recoger = 'Por_Recoger'
    A_Credito = 'A_Credito'
    Anulada = 'Anulada'
