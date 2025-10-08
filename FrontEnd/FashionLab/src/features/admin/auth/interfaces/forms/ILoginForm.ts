import { ILoginRef } from '@/features/admin/access/interfaces/refs/ILoginRef';

export interface ILoginForm {
  loginRefs?: ILoginRef;
  showModal?: boolean;
  action?: () => void;
  actionOnClose?: () => void;
}