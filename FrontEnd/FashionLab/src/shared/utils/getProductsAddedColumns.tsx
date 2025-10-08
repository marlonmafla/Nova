// TanStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Interfaces
import { IAddedProduct } from '@/shared/interfaces/tables/IAddedProduct';
import XMarkShapeButton from '@/shared/components/buttons/XMarkShapeButton';

const columnHelper = createColumnHelper<IAddedProduct>();

export const getProductsAddedColumns = (action: (id: number, type: string) => void) => {
  return [
    columnHelper.accessor('name', {
      header: () => <span className="text-gradient uppercase text-xs text-center">Producto</span>,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
    }),
    columnHelper.accessor('quantity', {
      header: () => <span className="text-gradient uppercase text-xs text-center">Cantidad</span>,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
    }),
    columnHelper.accessor('price', {
      header: () => (
        <span className="text-gradient uppercase text-xs text-center">Precio Unitario</span>
      ),
      cell: info => (
        <span className="text-[var(--color-70)] text-sm">{info.getValue().toFixed(2)}</span>
      ),
    }),
    columnHelper.accessor('total', {
      header: () => <span className="text-gradient uppercase text-xs text-center">Total</span>,
      cell: info => (
        <span className="text-[var(--color-70)] text-sm">{info.getValue().toFixed(2)}</span>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-2">
          <XMarkShapeButton action={() => action(Number(info.row.original.id), 'Remove')} />
        </span>
      ),
    }),
  ];
};
