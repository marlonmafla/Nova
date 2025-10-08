import { ISelectOptions } from '@/shared/interfaces/selectInputs/ISelectOptions';

export interface ISelectInputsProps {
  id: string;
  action?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: ISelectOptions[];
  disabled?: boolean;
}
