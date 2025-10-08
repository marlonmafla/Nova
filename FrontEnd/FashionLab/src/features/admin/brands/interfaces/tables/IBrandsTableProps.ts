// Brands
import { IBrandsModel } from '@/features/admin/brands/interfaces/IBrandsModel';

export interface IBrandsTableProps {
  brandsData: IBrandsModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}