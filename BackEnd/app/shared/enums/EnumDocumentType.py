# Python
from enum import Enum


class DocumentType(str, Enum):
    NIT = 'NIT'
    CC = 'CC'
    CE = 'CE'
    RC = 'RC'
    PAS = 'PAS'
    PRC = 'PRC'
