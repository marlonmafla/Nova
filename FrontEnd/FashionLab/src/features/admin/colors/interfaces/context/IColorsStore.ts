// Colors
import { IGetColorsDTO } from '@/features/admin/colors/interfaces/DTOs/IGetColorsDTO';
import { IColorsModel } from '@/features/admin/colors/models/IColorsModel';
import { ISendColorsDTO } from '@/features/admin/colors/interfaces//DTOs/ISendColorsDTO';

export interface IColorsStore {
  colorsCounter: number;
  colorsList: IGetColorsDTO[];
  color: IColorsModel | null;
  isLoadingColors: boolean;
  errorMessageColors: string | null;

  getColorsCounter: () => void;
  getColors: (search?: string, order_by?: string) => Promise<void>;
  getColorById: (colorId: number) => Promise<void>;
  addColor: (color: ISendColorsDTO) => Promise<void>;
  modifyColor: (colorId: number, color: ISendColorsDTO) => Promise<void>;
  deleteColor: (colorId: number) => Promise<void>;
  changeStateColor: (colorId: number, state: boolean) => Promise<void>;
  clearColor: () => void;
  clearError: () => void;
}