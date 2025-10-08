export interface ISearchBar {
  placeholder?: string;
  type?: string;
  accept?: string;
  action?: React.ChangeEventHandler<HTMLInputElement>;
  required?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  value?: string;
}
