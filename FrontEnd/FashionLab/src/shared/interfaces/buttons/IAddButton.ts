export interface IAddButton {
  text: string;
  icon?: string;
  action?: () => void;
  variant?: 'green' | 'nova' | 'neutral';
}
