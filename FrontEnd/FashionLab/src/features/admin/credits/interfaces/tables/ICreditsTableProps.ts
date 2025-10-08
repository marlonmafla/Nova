// Providers
import { ICreditsModel } from '@/features/admin/credits/interfaces/ICreditsModel';

export interface ICreditsTableProps {
  creditsData: ICreditsModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}
