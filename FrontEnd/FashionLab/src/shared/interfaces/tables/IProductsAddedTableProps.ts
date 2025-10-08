import { IAddedProduct } from '@/shared/interfaces/tables/IAddedProduct';

export interface IProductsAddedTableProps {
  productsData: IAddedProduct[];
  globalFilter?: string;
  setGlobalFilter?: (updater: string | ((old: string) => string)) => void;
}
