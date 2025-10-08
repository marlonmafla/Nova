//React
import React, { useMemo, useState } from 'react';
// TanStack-Table
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from '@tanstack/react-table';

// sales
import { ISalesTableProps } from '@/features/admin/sales/interfaces/tables/ISalesTableProps';
import { SalesColumns } from '@/features/admin/sales/utils/salesColumns';

// Componente de pedidos
const SalesTable: React.FC<ISalesTableProps> = ({
  salesData,
  globalFilter,
  setGlobalFilter,
  pagination,
  setPagination,
  handleShowModal,
}) => {
  // Lista con los proveedores para ordenar
  const [sorting, setSorting] = useState<SortingState>([]);

  // Lammada al metodo para la creacion de las columnas y la optimizacion de la tabla
  const columns = useMemo(
    () =>
      SalesColumns({
        handleShowModal,
      }),
    []
  );

  // Metodo para crear la tabla de TanStack-Table
  const salesTable = useReactTable({
    data: salesData,
    columns,
    state: {
      pagination,
      sorting,
      globalFilter,
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    // Renderizado de la tabla (estilo alineado con otros CRUDs)
    <table className="min-w-full divide-y divide-[var(--gradient-button-gold)] border-gradient rounded">
      {/* Cabecera de la tabla */}
      <thead className="bg-[var(--negro-500)] border-lt-2">
        {/* Fila de la cabecera */}
        {salesTable.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {/* Espacio de cada columna de la cabecera */}
            {headerGroup.headers.map(header => (
              <th
                key={header.id}
                onClick={
                  header.column.getCanSort() ? () => header.column.toggleSorting() : undefined
                }
                className={`${['estado', 'detalles', 'acciones'].includes(header.column.columnDef.id || '') ? 'px-2 text-center ' : 'px-5 text-left'} py-4 border-lt-2`}
              >
                {/* Texto de la cabecera */}
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      {/* Cuerpo de la tabla */}
      <tbody className="bg-[var(--negro-400)] border-b divide-y divide-[var(--negro-300)]">
        {/* Fila del cuerpo */}
        {salesTable.getRowModel().rows.map(row => (
          <tr key={row.id} className="hover:bg-[var(--color-300-alpha)]">
            {/* Espacio de cada columna del cuerpo */}
            {row.getVisibleCells().map(cell => (
              <td
                key={cell.id}
                className={`${['estado', 'detalles', 'acciones'].includes(cell.column.columnDef.id || '') ? 'px-2 text-center' : ''} px-5 py-4 whitespace-nowrap text-xs truncate max-w-xs`}
                title={`${['estado', 'detalles', 'acciones'].includes(cell.column.columnDef.id || '') ? '' : String(cell.getValue())}`}
              >
                {/* Texto del cuerpo */}
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SalesTable;
