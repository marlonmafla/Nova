export interface IProductFromCard {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  stock?: number;
  quantity?: number;
  size?: string;
  color?: string;
}
