// Brands
import { IGetBrandsDTO } from '@/features/admin/brands/interfaces/DTOs/IGetBrandsDTO';
import { IBrandsModel } from '@/features/admin/brands/models/IBrandsModel';
import { ISendBrandsDTO } from '@/features/admin/brands/interfaces/DTOs/ISendBrandsDTO';

export interface IBrandsStore {
  brandsCounter: number;
  brandsList: IGetBrandsDTO[];
  brand: IBrandsModel | null;
  isLoadingBrands: boolean;
  errorMessageBrands: string | null;

  getBrandsCounter: () => void;
  getBrands: (search?: string, order_by?: string) => Promise<void>;
  getBrandById: (brandId: number) => Promise<void>;
  addBrand: (brand: ISendBrandsDTO) => Promise<void>;
  modifyBrand: (brandId: number, brand: ISendBrandsDTO) => Promise<void>;
  deleteBrand: (brandId: number) => Promise<void>;
  changeStateBrand: (brandId: number, state: boolean) => Promise<void>;
  clearBrand: () => void;
  clearError: () => void;
}