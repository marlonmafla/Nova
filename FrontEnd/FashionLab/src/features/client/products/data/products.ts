export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};

export const PRODUCTS: Product[] = [
  { id: 1, title: "Camiseta adidas", price: 100000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8", category: "Technology" },
  { id: 2, title: "Zapatos Nike", price: 180000, image: "https://images.unsplash.com/photo-1528701800489-20be9c63a7d4", category: "Fashion" },
  { id: 3, title: "Reloj Inteligente", price: 220000, image: "https://images.unsplash.com/photo-1503602642458-232111445657", category: "Electronics" },
  { id: 4, title: "Mochila urbana", price: 75000, image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634", category: "Accessories" },
  { id: 5, title: "Gafas Urban", price: 95000, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083", category: "Accessories" },
  { id: 6, title: "Chaqueta Tech", price: 310000, image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543", category: "Fashion" },
];
