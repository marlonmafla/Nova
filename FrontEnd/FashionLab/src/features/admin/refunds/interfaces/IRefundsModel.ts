import { enumRefundsState } from "./DTO/enumRefundsState";


export interface IRefundsModel {
  codigo_devolucion: number;
  codigo_venta: number;
  fecha_devolucion: Date;
  total: number;
  estado: enumRefundsState;
}
