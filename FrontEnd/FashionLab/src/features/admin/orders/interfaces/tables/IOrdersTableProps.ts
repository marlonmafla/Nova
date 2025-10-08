// Pedidos
import { IOrdersModel } from '@/features/admin/orders/interfaces/IOrdersModel';

export interface IOrdersTableProps {
  ordersData: IOrdersModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
