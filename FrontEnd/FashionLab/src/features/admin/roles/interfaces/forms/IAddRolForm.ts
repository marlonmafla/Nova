// Roles
import { IRolesRef } from '../refs/IRolesRef';

export interface IAddRolForm {
  rolesRef: IRolesRef;
  showAddModal: boolean;
  action: () => void;
  actionOnClose?: () => void;
}
