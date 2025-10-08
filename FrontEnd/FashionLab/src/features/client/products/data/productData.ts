// src/features/client/products/data/productData.ts

// Define el tipo para un objeto de producto
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  title: string;
}

// Usa el tipo para la lista de productos
export const products: Product[] = [
  {
    id: '1',
    name: 'Camiseta Fashion',
    description: 'Una camiseta de alta calidad con un diseño exclusivo.',
    price: 25.99,
    image: 'ruta/a/tu/imagen1.jpg',
    title: 'Camiseta Fashion' // Asegúrate de que todos los productos tengan un título
  },
  {
    id: '2',
    name: 'Jeans Clásicos',
    description: 'Pantalones de mezclilla duraderos para cualquier ocasión.',
    price: 49.99,
    image: 'ruta/a/tu/imagen2.jpg',
    title: 'Jeans Clásicos'
  },
  // Agrega más productos aquí con el mismo formato
];