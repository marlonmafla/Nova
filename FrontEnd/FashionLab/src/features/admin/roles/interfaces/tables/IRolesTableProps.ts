// Roles
import { IRolesModel } from '@/features/admin/roles/interfaces/IRolesModel';

export interface IRolesTableProps {
  rolesData: IRolesModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
