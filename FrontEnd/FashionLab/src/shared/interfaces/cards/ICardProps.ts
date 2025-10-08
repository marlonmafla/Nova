import { IProductFromCard } from './IProductFromCard';

export interface CardProps {
  product: IProductFromCard;
  action?: (product: IProductFromCard) => void;
  mode?: 'add' | 'summary';
  onRemove?: (product: IProductFromCard) => void;
}
