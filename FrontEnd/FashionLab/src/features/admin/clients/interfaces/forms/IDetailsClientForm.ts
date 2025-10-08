// Clients
import { IClientsRef } from '@/features/admin/clients/interfaces/refs/IClientsRef';

export interface IDetailsClientForm {
  clientsRef: IClientsRef;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}
