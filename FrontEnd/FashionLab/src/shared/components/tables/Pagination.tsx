// Iconify
import { Icon } from '@iconify/react/dist/iconify.js';
// Shared
import { paginationStore } from '@/shared/context/paginationStore';

const Pagination: React.FC<{ quantity: number }> = ({ quantity }) => {
  // ========== CONTEXT ========== //
  // Atributos
  const pagination = paginationStore(state => state.pagination);
  // Metodos
  const setPagination = paginationStore(state => state.setPagination);

  // Cantidad total de paginas que debemos mostrar
  const totalPages = Math.ceil(quantity / pagination.pageSize);

  // Metodo paga ir a la siguiente pagina
  const handleNextPage = () => {
    if (pagination.pageIndex < totalPages) {
      setPagination({ pageIndex: pagination.pageIndex + 1, pageSize: pagination.pageSize });
    }
  };

  // Metodo paga ir a la pagina anterior
  const handlePreviousPage = () => {
    if (pagination.pageIndex > 1) {
      setPagination({ pageIndex: pagination.pageIndex - 1, pageSize: pagination.pageSize });
    }
  };

  // Metodo paga ir a pagina en especifico
  const handlePageClick = (pageIndex: number) => {
    setPagination({ pageIndex: pageIndex, pageSize: pagination.pageSize });
  };

  // Metodo para hacer la numeracion de la paginacion
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    // Paginacion para la tabla de cada modulo
    <div className="flex items-center gap-2">
      {/* Flecha izquierda */}
      <div
        onClick={handlePreviousPage}
        className="text-[var(--color-50)] px-2 py-2 w-9 h-9 flex justify-center items-center border-2 border-[var(--color-400)] cursor-pointer rounded hover:shadow-[var(--shadow-gold-glow)]"
      >
        <Icon icon="gravity-ui:triangle-left-fill" width="16" height="16" color="var(--color-50)" />
      </div>

      {/* Recorremos la lista y creamos cada boton de la paginacion */}
      {pageNumbers.map(page => (
        // Botones de numeracion de la paginacion
        <div
          key={page}
          onClick={() => handlePageClick(page)}
          className={`${
            page === pagination.pageIndex
              ? 'bg-[var(--color-400)] text-[var(--color-50)] border-[var(--color-800)] shadow-[var(--shadow-gold-soft)]'
              : 'text-[var(--color-50)]'
          } px-2 py-2 w-9 h-9 flex justify-center items-center border-2 border-[var(--color-400)] cursor-pointer rounded hover:shadow-[var(--shadow-gold-glow)]`}
        >
          {page}
        </div>
      ))}

      {/* Flecha derecha */}
      <div
        onClick={handleNextPage}
        className="text-[var(--color-50)] px-2 py-2 w-9 h-9 flex justify-center items-center border-2 border-[var(--color-400)] cursor-pointer rounded hover:shadow-[var(--shadow-gold-glow)]"
      >
        <Icon
          icon="gravity-ui:triangle-right-fill"
          width="16"
          height="16"
          color="var(--color-50)"
        />
      </div>
    </div>
  );
};

export default Pagination;
