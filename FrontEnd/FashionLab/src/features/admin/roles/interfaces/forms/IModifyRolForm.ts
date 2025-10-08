// Roles
import { IRolesRef } from '../refs/IRolesRef';

export interface IModifyRolForm {
  rolesRef: IRolesRef;
  showModifyModal: boolean;
  action: () => void;
  actionOnClose: () => void;
}
