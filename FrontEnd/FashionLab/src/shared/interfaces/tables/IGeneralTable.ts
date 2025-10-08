import { SetStateAction } from 'react';

export interface IGeneralTable<T> {
  data: T[];
  setOrder: React.Dispatch<SetStateAction<string>>;
  order: string | null;
  handleShowModal: (id: number, type: string, data?: any) => void;
}
