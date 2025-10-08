// Clients
import { IClientsRef } from '@/features/admin/clients/interfaces/refs/IClientsRef';

export interface IAddClientForm {
  clientsRef: IClientsRef;
  showAddModal: boolean;
  action: () => void;
  actionOnClose?: () => void;
}
