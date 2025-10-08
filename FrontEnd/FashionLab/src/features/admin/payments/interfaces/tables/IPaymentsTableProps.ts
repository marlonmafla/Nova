// Payments
import { IPaymentsModel } from '@/features/admin/payments/interfaces/IPaymentsModel';

export interface IPaymentsTableProps {
  paymentsData: IPaymentsModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
