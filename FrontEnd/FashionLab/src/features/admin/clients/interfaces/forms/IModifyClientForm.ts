// Clients
import { IClientsRef } from '@/features/admin/clients/interfaces/refs/IClientsRef';

export interface IModifyClientForm {
  clientsRef: IClientsRef;
  showModifyModal: boolean;
  action: () => void;
  actionOnClose: () => void;
}
