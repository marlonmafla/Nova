// React
import { ReactNode } from 'react';

export interface IBaseForm {
  title: string;
  showModal?: boolean;
  icon?: string;
  btnText?: string;
  action?: () => void;
  actionOnClose?: () => void;
  actionButtons?: ReactNode;
  children?: ReactNode;
}
