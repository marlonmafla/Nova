// Providers
import { IProvidersModel } from '@/features/admin/providers/interfaces/IProvidersModel';

export interface IProvidersTableProps {
  providersData: IProvidersModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
