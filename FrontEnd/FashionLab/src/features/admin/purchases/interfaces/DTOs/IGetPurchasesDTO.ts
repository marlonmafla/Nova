import { enumPurchasesState } from '@/shared/interfaces/enums/enumPurchasesState';

export interface IGetPurchasesDTO {
  codigo_compra: number;
  fecha_compra: Date;
  estado: enumPurchasesState;
  total: number;
  proveedor: string;
}
