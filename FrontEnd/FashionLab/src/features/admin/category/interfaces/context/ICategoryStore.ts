// Categories
import { IGetCategoryDTO } from '@/features/admin/category/interfaces/DTOs/IGetCategoryDTO';
import { ICategoryModel } from '@/features/admin/category/models/ICategoryModel';
import { ISendCategoryDTO } from '@/features/admin/category/interfaces//DTOs/ISendCategoryDTO';

export interface ICategoryStore {
  categoriesCounter: number;
  categoriesList: IGetCategoryDTO[];
  category: ICategoryModel | null;
  isLoadingCategory: boolean;
  errorMessageCategory: string | null;

  getCategoriesCounter: () => void;
  getCategories: (search?: string, order_by?: string) => Promise<void>;
  getCategoryById: (categoryId: number) => Promise<void>;
  addCategory: (category: ISendCategoryDTO) => Promise<void>;
  modifyCategory: (categoryId: number, category: ISendCategoryDTO) => Promise<void>;
  deleteCategory: (categoryId: number) => Promise<void>;
  changeStateCategory: (categoryId: number, state: boolean) => Promise<void>;
  clearCategory: () => void;
  clearError: () => void;
}