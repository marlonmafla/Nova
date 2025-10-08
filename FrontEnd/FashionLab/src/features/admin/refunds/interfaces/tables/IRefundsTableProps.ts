// Providers
import { IRefundsModel } from '@/features/admin/refunds/interfaces/IRefundsModel';

export interface IRefundsTableProps {
  refundsData: IRefundsModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
