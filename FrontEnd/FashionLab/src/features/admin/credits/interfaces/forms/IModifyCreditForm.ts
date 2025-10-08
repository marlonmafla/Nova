// Providers
import { ICreditsRef } from '@/features/admin/credits/interfaces/refs/ICreditsRef';

export interface IModifyCreditForm {
  creditsRef: ICreditsRef;
  showModifyModal: boolean;
  action: () => void;
  actionOnClose: () => void;
}
