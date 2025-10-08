// Providers
import { ICreditsRef } from '@/features/admin/credits/interfaces/refs/ICreditsRef';

export interface IDetailsCreditsForm {
  creditsRef: ICreditsRef;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}
