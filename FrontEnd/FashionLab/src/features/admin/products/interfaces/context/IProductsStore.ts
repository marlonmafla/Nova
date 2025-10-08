// Products
import { IGetProductsDTO } from '..//DTOs/IGetProductsDTO';
import { IProductsModel } from '@/features/admin/products/models/IProductsModel';
import { ISendProductsDTO } from '@/features/admin/products/interfaces//DTOs/ISendProductsDTO';

export interface IProductsStore {
  productsCounter: number;
  productsList: IGetProductsDTO[];
  product: IProductsModel | null;
  isLoadingProducts: boolean;
  errorMessageProducts: string | null;

  getProductsCounter: () => void;
  getProducts: (search?: string, order_by?: string) => Promise<void>;
  getProductById: (productId: number) => Promise<void>;
  addProduct: (product: ISendProductsDTO) => Promise<void>;
  modifyProduct: (productId: number, product: ISendProductsDTO) => Promise<void>;
  deleteProduct: (productId: number) => Promise<void>;
  changeStateProduct: (productId: number, state: boolean) => Promise<void>;
  clearProduct: () => void;
  clearError: () => void;
}