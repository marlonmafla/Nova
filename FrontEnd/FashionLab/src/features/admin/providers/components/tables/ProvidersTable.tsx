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
// Providers
import { ProvidersColumns } from '@/features/admin/providers/utils/providersColumns';
import { IGetProvidersDTO } from '@/features/admin/providers/interfaces/DTOs/IGetProvidersDTO';
// Shared
import { IGeneralTable } from '@/shared/interfaces/tables/IGeneralTable';

// Componente de proveedores
const ProvidersTable: React.FC<IGeneralTable<IGetProvidersDTO>> = ({
  data,
  order,
  setOrder,
  handleShowModal,
}) => {
  // Lammada al metodo para la creacion de las columnas y la optimizacion de la tabla
  const columns = useMemo(
    () =>
      ProvidersColumns({
        handleShowModal,
      }),
    [handleShowModal]
  );

  // Metodo para crear la tabla de TanStack-Table
  const providersTable = useReactTable({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getRowId: row => row.id_proveedor.toString(),
  });

  return (
    // Renderizado de la tabla
    <table className="min-w-full divide-y divide-[var(--gradient-button-gold)] border-gradient rounded">
      {/* Cabecera de la tabla */}
      <thead className="bg-[var(--negro-500)] border-lt-2">
        {/* Fila de la cabecera */}
        {providersTable.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {/* Espacio de cada columna de la cabecera */}
            {headerGroup.headers.map(header => (
              <th
                key={header.id}
                onClick={() =>
                  ['id_proveedor', 'razon_social', 'documento', 'correo', 'telefono'].includes(
                    String(header.id)
                  )
                    ? order == header.id
                      ? setOrder('-' + header.id)
                      : setOrder(header.id)
                    : ''
                }
                className={`
                  py-4 border-lt-2 px-5
                  ${['detalles', 'acciones'].includes(header.column.columnDef.id || '') ? 'px-2 text-center w-px' : ''} 
                  ${header.column.columnDef.id == 'estado' ? 'px-2 text-center' : ''}
                  `}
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
        {providersTable.getRowModel().rows.map(row => (
          <tr key={row.id} className="hover:bg-[var(--color-300-alpha)]">
            {/* Espacio de cada columna del cuerpo */}
            {row.getVisibleCells().map(cell => (
              <td
                key={cell.id}
                className={`
                  px-5 py-4 whitespace-nowrap text-xs truncate max-w-xs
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

export default ProvidersTable;
