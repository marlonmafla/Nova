import React from 'react';
import { Icon } from '@iconify/react';
import { IProductsModel } from '../models/IProductsModel';

interface ProductCardProps {
  product: IProductsModel;
  onEdit: (product: IProductsModel) => void;
  onDelete: (id: number) => void;
  onView: (product: IProductsModel) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete, onView }) => {
  const getStatusColor = (estado: string) => {
    switch (estado) {
      case 'activo':
        return 'bg-green-500';
      case 'inactivo':
        return 'bg-gray-500';
      case 'agotado':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (estado: string) => {
    switch (estado) {
      case 'activo':
        return 'Activo';
      case 'inactivo':
        return 'Inactivo';
      case 'agotado':
        return 'Agotado';
      default:
        return 'Desconocido';
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const imageSrc = product.imagen_url || (product.imagenes && product.imagenes[0]) || '';

  return (
    <div className="bg-[var(--negro-500)] border border-[var(--negro-300)] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-[var(--color-300)]">
      {/* Image Section */}
      <div className="relative h-48 bg-[var(--negro-450)] overflow-hidden">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={product.nombre}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon icon="tabler:photo" width="64" height="64" className="text-[var(--negro-300)]" />
          </div>
        )}
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(product.estado)}`}>
            {getStatusText(product.estado)}
          </span>
        </div>

        {/* Featured Badge */}
        {product.destacado && (
          <div className="absolute top-3 right-3">
            <div className="bg-yellow-500 text-white p-1 rounded-full">
              <Icon icon="tabler:star-filled" width="16" height="16" />
            </div>
          </div>
        )}

        {/* Stock Warning */}
        {product.stock <= (product.stock_minimo || 5) && product.stock > 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              Stock Bajo
            </span>
          </div>
        )}

        {product.stock === 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              Sin Stock
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Product Name and Code */}
        <div className="mb-3">
          <h3 className="text-[var(--color-100)] font-semibold text-lg mb-1 line-clamp-2">
            {product.nombre}
          </h3>
          <p className="text-[var(--color-200)] text-sm">
            Código: {product.codigo_productos}
          </p>
          <p className="text-[var(--color-200)] text-sm">
            Ref: {product.referencia}
          </p>
        </div>

        {/* Price Section */}
        <div className="mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-[var(--color-300)] font-bold text-xl">
              {formatPrice(product.precio_unitario)}
            </span>
            {product.precio_descuento && product.precio_descuento > 0 && (
              <>
                <span className="text-[var(--color-200)] line-through text-sm">
                  {formatPrice(product.precio_descuento)}
                </span>
                {product.descuento_porcentaje && (
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                    -{product.descuento_porcentaje}%
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Stock and Category Info */}
        <div className="mb-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[var(--color-200)] text-sm">Stock:</span>
            <span className={`font-medium ${
              product.stock === 0 ? 'text-red-400' : 
              product.stock <= (product.stock_minimo || 5) ? 'text-orange-400' : 
              'text-green-400'
            }`}>
              {product.stock} unidades
            </span>
          </div>
          
          {product.descripcion && (
            <p className="text-[var(--color-200)] text-sm line-clamp-2">
              {product.descripcion}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => onView(product)}
            className="flex-1 bg-[var(--negro-450)] text-[var(--color-100)] py-2 px-3 rounded-lg hover:bg-[var(--negro-400)] transition-colors flex items-center justify-center space-x-1"
          >
            <Icon icon="tabler:eye" width="16" height="16" />
            <span className="text-sm">Ver</span>
          </button>
          
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-[var(--color-300)] text-white py-2 px-3 rounded-lg hover:bg-[var(--color-400)] transition-colors flex items-center justify-center space-x-1"
          >
            <Icon icon="tabler:edit" width="16" height="16" />
            <span className="text-sm">Editar</span>
          </button>
          
          <button
            onClick={() => product.id && onDelete(product.id)}
            className="bg-red-500 text-white py-2 px-3 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center"
          >
            <Icon icon="tabler:trash" width="16" height="16" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
