from enum import Enum


class EnumSalesType(str, Enum):
    Directa = 'Directa'
    Pedido = 'Pedido'
    A_Credito = 'A_Credito'
