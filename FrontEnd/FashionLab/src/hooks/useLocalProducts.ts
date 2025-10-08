import { useState, useEffect } from 'react';
// @ts-ignore
import productosData from '@/data/productos_fashion.json';

interface Product {
  codigo_producto: string;
  nombre: string;
  precio_unitario: number;
  imagen_url?: string;
  imagen_principal?: string;
  imagenes?: string[];
  descripcion?: string;
  rating?: number;
  reviews?: number;
  discount?: number;
  isNew?: boolean;
  isFeatured?: boolean;
  stock?: number;
  estado?: boolean;
  codigo_categoria?: string;
  codigo_marca?: string;
  tallas?: string[];
  colores?: string[];
}

export const useLocalProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        
        // Simular un pequeño delay para mostrar el loading
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Mapear los productos del JSON local al formato esperado
        const mappedProducts: Product[] = productosData.map((product, index) => ({
          ...product,
          // Agregar campos adicionales si no existen
          rating: 4.5,
          reviews: Math.floor(Math.random() * 100) + 10,
          isNew: index < 2,
          isFeatured: index < 3,
          // Asegurar que imagen_url esté disponible desde imagenes
          imagen_url: product.imagenes?.[0] || '',
          imagen_principal: product.imagenes?.[0] || ''
        }));

        setProducts(mappedProducts);
        setError(null);
      } catch (err) {
        console.error('Error loading local products:', err);
        setError('Error al cargar los productos locales');
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  return {
    data: products,
    isLoading,
    error,
    refetch: () => {
      setIsLoading(true);
      // Recargar productos
      const loadProducts = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          const mappedProducts: Product[] = productosData.map((product, index) => ({
            ...product,
            rating: 4.5,
            reviews: Math.floor(Math.random() * 100) + 10,
            isNew: index < 2,
            isFeatured: index < 3,
            imagen_url: product.imagenes?.[0] || '',
            imagen_principal: product.imagenes?.[0] || ''
          }));
          setProducts(mappedProducts);
          setError(null);
        } catch (err) {
          setError('Error al recargar los productos');
        } finally {
          setIsLoading(false);
        }
      };
      loadProducts();
    }
  };
};