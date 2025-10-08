import React from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "./products";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-10 text-center text-red-500">
        <h2>Producto no encontrado</h2>
        <Link to="/" className="text-blue-400 underline">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--negro-400)] text-[var(--color-400)] p-10">
      <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-lg bg-[var(--negro-300)]/70 border border-[var(--color-300)]/20">
        <img src={product.image} alt={product.title} className="w-full h-96 object-cover" />
        <div className="p-8">
          <h1 className="text-4xl font-bold">{product.title}</h1>
          <p className="text-xl text-[var(--color-70)] mt-2">
            Categoría: {product.category}
          </p>
          <p className="text-2xl font-semibold mt-4">${product.price.toLocaleString("es-CO")}</p>
          <p className="mt-6 text-lg text-[var(--color-100)]">
            Aquí puedes poner una descripción más detallada del producto, sus características y beneficios.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 rounded-full bg-[var(--color-400)] text-black font-semibold">
              Comprar ahora
            </button>
            <Link
              to="/"
              className="px-6 py-3 rounded-full border border-[var(--color-300)]/40 text-[var(--color-400)]"
            >
              Volver
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
