from enum import Enum


class EnumPaymentsState(str, Enum):
    Pendiente = 'Pendiente'
    Aprobado = 'Aprobado'
    Rechazado = 'Rechazado'
    Anulado = 'Anulado'
