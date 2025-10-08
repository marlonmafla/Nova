export interface IChangeStateButton {
  state: boolean;
  action: React.Dispatch<React.SetStateAction<boolean>>;
}
