// src/features/client/products/data/productDetailsPage.tsx

import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from "framer-motion";
import { products, Product } from "./productData"; // Asegúrate de que la ruta sea correcta

const ProductDetailsPage: React.FC = () => {
  const { productId } = useParams();

  // Maneja el caso en que el productId no existe
  const product = products.find(p => p.id.toString() === productId);
    undefined;

  if (!product) {
    return (
      <div className="min-h-screen bg-[var(--negro-400)] text-[var(--color-400)] flex items-center justify-center">
        <div>Producto no encontrado.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--negro-400)] text-[var(--color-400)] flex flex-col items-center overflow-x-hidden pt-20">
      <main className="w-full max-w-7xl px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Columna de la imagen */}
          <div className="rounded-3xl overflow-hidden border border-[var(--color-300)]/20 shadow-[var(--shadow-gold-soft)]">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Columna de los detalles */}
          <div className="text-[var(--color-100)]">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-400)] mb-4">{product.title}</h1>
            {/* Aquí debes asegurarte que tu interfaz 'Product' tenga una propiedad 'description' */}
            <p className="text-xl mb-6">{product.description}</p>
            <p className="text-3xl font-semibold mb-8">${product.price.toLocaleString("es-CO")}</p>
            <button className="px-7 py-3 rounded-full text-black font-semibold bg-[var(--color-400)] shadow-[var(--shadow-gold-mini)] hover:brightness-110 transition">
              Añadir al carrito
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default ProductDetailsPage;
