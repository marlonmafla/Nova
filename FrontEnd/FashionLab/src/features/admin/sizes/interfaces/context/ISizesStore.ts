// Sizes
import { IGetSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/IGetSizesDTO';
import { ISizesModel } from '@/features/admin/sizes/models/ISizesModel';
import { ISendSizesDTO } from '@/features/admin/sizes/interfaces//DTOs/ISendSizesDTO';

export interface ISizesStore {
  sizesCounter: number;
  sizesList: IGetSizesDTO[];
  size: ISizesModel | null;
  isLoadingSizes: boolean;
  errorMessageSizes: string | null;

  getSizesCounter: () => Promise<void>;
  getSizes: () => Promise<void>;
  getSizeById: (sizeId: string) => Promise<void>;
  addSize: (size: ISendSizesDTO) => Promise<void>;
  modifySize: (sizeId: string, size: ISendSizesDTO) => Promise<void>;
  deleteSize: (sizeId: string) => Promise<void>;
  changeStateSize: (sizeId: string, state: boolean) => Promise<void>;
  clearSize: () => void;
  clearError: () => void;
}