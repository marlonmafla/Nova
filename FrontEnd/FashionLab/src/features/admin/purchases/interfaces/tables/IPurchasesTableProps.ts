// Purchases
import { IPurchasesModel } from '@/features/admin/purchases/interfaces/IPurchasesModel';

export interface IPurchasesTableProps {
  purchasesData: IPurchasesModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
