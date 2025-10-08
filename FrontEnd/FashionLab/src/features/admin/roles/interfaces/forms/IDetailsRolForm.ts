// Roles
import { IRolesRef } from '../refs/IRolesRef';

export interface IDetailsRolForm {
  rolesRef: IRolesRef;
  showDetailsModal: boolean;
  actionOnClose: () => void;
}
