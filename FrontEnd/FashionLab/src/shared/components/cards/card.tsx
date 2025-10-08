import { useState } from 'react';
import AddButton from '@/shared/components/buttons/AddButton';
import { CardProps } from '@/shared/interfaces/cards/ICardProps';

export default function Card({ product, action, mode = 'add', onRemove }: CardProps) {
  const [quantity, setQuantity] = useState(product.quantity ?? 1);
  const [selectedSize, setSelectedSize] = useState(product.size ?? '');
  const [selectedColor, setSelectedColor] = useState(product.color ?? '');

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="group flex min-w-135 max-w-4xl rounded-2xl border border-[#333] shadow-2xl h-[220px] overflow-hidden transition-all duration-500 hover:scale-[1.02]">
      <div className="w-2/5 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700"
        />
      </div>

      <div className="px-6 py-2 flex flex-col h-full w-3/5 text-neutral-100 z-10">
        <div className="flex flex-col justify-evenly h-full gap-2">
          <div className="inline-block w-30 text-center m-0">
            <p className="text-xs text-yellow-400 uppercase tracking-wider font-bold truncate bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20 backdrop-blur-sm">
              {product.category}
            </p>
          </div>

          <h3 className="text-lg font-bold text-yellow-100 break-words">{product.title}</h3>

          <p className="text-sm text-neutral-300">Precio: ${product.price}</p>

          {mode === 'summary' && (
            <>
              <p className="text-sm text-neutral-400">Talla: {product.size || 'N/A'}</p>
              <p className="text-sm text-neutral-400">Color: {product.color || 'N/A'}</p>
              <p className="text-sm text-neutral-300">Cantidad: {product.quantity}</p>
              <p className="text-sm text-green-400 font-bold">
                Total: ${product.price * (product.quantity ?? 1)}
              </p>
              {onRemove && (
                <div className="mt-2">
                  <button
                    onClick={() => onRemove(product)}
                    className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 rounded-lg"
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {mode === 'add' && (
          <div className="flex flex-col gap-3 mt-3 group-hover:opacity-100 transition-all">
            <div className="flex gap-4 items-center">
              <select
                value={selectedSize}
                onChange={e => setSelectedSize(e.target.value)}
                className="bg-[#2a2a2a] border border-[#444] rounded px-2 py-1 text-sm text-white"
              >
                <option value="">Talla</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </select>

              <div className="flex items-center gap-2">
                <select
                  value={selectedColor}
                  onChange={e => setSelectedColor(e.target.value)}
                  className="bg-[#2a2a2a] border border-[#444] rounded px-2 py-1 text-sm text-white"
                >
                  <option value="">Color</option>
                  <option value="red">Rojo</option>
                  <option value="blue">Azul</option>
                  <option value="green">Verde</option>
                  <option value="black">Negro</option>
                </select>

                {selectedColor && (
                  <span
                    className="w-5 h-5 rounded-full border border-white"
                    style={{ backgroundColor: selectedColor }}
                  ></span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center bg-[#2a2a2a] rounded-lg border border-[#444] overflow-hidden">
                <button
                  onClick={decreaseQuantity}
                  className="px-3 py-2 text-yellow-400 hover:bg-yellow-400/10 transition-colors duration-200 font-bold text-sm cursor-pointer"
                >
                  -
                </button>
                <span className="min-w-[40px]">
                  <input
                    type="number"
                    value={quantity}
                    className="max-w-[40px] text-sm text-white font-medium text-center"
                  />
                </span>
                <button
                  onClick={increaseQuantity}
                  className="px-3 py-2 text-yellow-400 hover:bg-yellow-400/10 transition-colors duration-200 font-bold text-sm cursor-pointer"
                >
                  +
                </button>
              </div>

              <AddButton
                text="Agregar"
                action={() =>
                  action?.({
                    ...product,
                    quantity,
                    size: selectedSize,
                    color: selectedColor,
                  })
                }
                icon="fluent:tag-add-32-regular"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
