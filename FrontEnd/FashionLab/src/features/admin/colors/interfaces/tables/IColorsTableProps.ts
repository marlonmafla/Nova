// Colors
import { IColorsModel } from '@/features/admin/colors/interfaces/IColorsModel';

export interface IColorsTableProps {
  colorsData: IColorsModel[];
  globalFilter: string;
  setGlobalFilter: React.Dispatch<React.SetStateAction<string>>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
  handleShowModal: (id: number, type: string) => void;
}