import { ReactNode, useRef } from 'react';

export const CardCarousel: React.FC<{ children: ReactNode }> = ({ children }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -560, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 560, behavior: 'smooth' });
  };

  return (
    <div className="relative w-156">
      {/* Botón izquierdo */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-yellow-400 text-black font-bold px-2 py-1 rounded z-10"
      >
        ‹
      </button>

      {/* Contenedor con scroll horizontal */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto mx-8 gap-6 py-4 px-2 scroll-smooth hide-scroll"
      >
        {children}
      </div>

      {/* Botón derecho */}
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-yellow-400 text-black font-bold px-2 py-1 rounded z-10"
      >
        ›
      </button>
    </div>
  );
};

export default CardCarousel;
