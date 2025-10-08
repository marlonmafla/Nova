export interface IAddedProduct {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
  color?: string;
  size?: string;
  image?: string;
  category?: string;
}
