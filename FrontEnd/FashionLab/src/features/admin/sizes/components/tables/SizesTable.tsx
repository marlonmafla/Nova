//React
import React, { useMemo } from 'react';
// TanStack-Table
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
// Sizes
import { SizesColumns } from '@/features/admin/sizes/utils/SizesColumns';
import { IGetSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/IGetSizesDTO';
// Shared
import { IGeneralTable } from '@/shared/interfaces/tables/IGeneralTable';

// Componente de tamaños
const SizesTable: React.FC<IGeneralTable<IGetSizesDTO>> = ({
  data,
  order,
  setOrder,
  handleShowModal,
}) => {
  // Lammada al metodo para la creacion de las columnas y la optimizacion de la tabla
  const columns = useMemo(
    () =>
      SizesColumns({
        handleShowModal,
      }),
    [handleShowModal]
  );

  // Metodo para crear la tabla de TanStack-Table
  const sizesTable = useReactTable({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getRowId: row => String((row as any).id),
  });

  return (
    // Renderizado de la tabla
    <table className="min-w-full rounded-xl overflow-hidden shadow-md divide-y divide-[var(--gradient-button-gold)] border-gradient">
      {/* Cabecera de la tabla */}
      <thead className="bg-[var(--negro-500)] border-lt-2 text-sm font-semibold">
        {/* Fila de la cabecera */}
        {sizesTable.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {/* Espacio de cada columna de la cabecera */}
            {headerGroup.headers.map(header => (
              <th
                key={header.id}
                onClick={header.column.getToggleSortingHandler()}
                className={`
                  py-4 border-lt-2 px-5 select-none cursor-pointer
                  ${['detalles', 'acciones'].includes(header.column.columnDef.id || '') ? 'px-2 text-center w-px' : ''} 
                  ${header.column.columnDef.id == 'estado' ? 'px-2 text-center' : ''}
                  `}
              >
                {/* Texto de la cabecera */}
                {flexRender(header.column.columnDef.header, header.getContext())}
                {header.column.getCanSort() && (
                  <span className="ml-1 text-xs">
                    {header.column.getIsSorted() === 'asc' ? '▲' : header.column.getIsSorted() === 'desc' ? '▼' : ''}
                  </span>
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>

      {/* Cuerpo de la tabla */}
      <tbody className="bg-transparent border-b divide-y divide-[var(--negro-300)] text-sm">
        {/* Fila del cuerpo */}
        {sizesTable.getRowModel().rows.map(row => (
          <tr key={row.id} className="odd:bg-[var(--negro-400)] even:bg-[var(--negro-300)] hover:bg-[var(--color-300-alpha)] transition-colors">
            {/* Espacio de cada columna del cuerpo */}
            {row.getVisibleCells().map(cell => (
              <td
                key={cell.id}
                className={`
                  px-5 py-4 whitespace-nowrap truncate max-w-xs
                  ${['detalles', 'acciones'].includes(cell.column.columnDef.id || '') ? 'px-2 text-center' : ''} 
                  ${cell.column.columnDef.id == 'estado' ? 'px-2 text-center' : ''}
                  `}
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

export default SizesTable;
