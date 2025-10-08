export interface IModifyUserForm {
  userId: number;
  showModifyModal: boolean;
  actionOnClose: () => void;
}