import { enumCreditsState } from "./DTO/enumCreditsState ";

export interface ICreditsModel {
  codigo_cartera: number;
  codigo_venta: number;
  fecha_emision: Date;
  saldo_pagar: number;
  estado: enumCreditsState;
}
