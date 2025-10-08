//React
import { useMemo, useState } from 'react';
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
// Users
import { UsersColumns } from '@/features/admin/users/utils/usersColumns';
import { IGetUsersDTO } from '@/features/admin/users/interfaces/DTOs/IGetUsersDTO';
// Shared
import { paginationStore } from '@/shared/context/paginationStore';
import { IGeneralTable } from '@/shared/interfaces/tables/IGeneralTable';

// Componente de usuarios
const UsersTable: React.FC<IGeneralTable<IGetUsersDTO>> = ({
  data,
  globalFilter,
  setGlobalFilter,
  handleShowModal,
}) => {
  // ========== USESTATE ========== //
  // Lista con los usuarios para ordenar
  const [sorting, setSorting] = useState<SortingState>([]);

  // ========== CONTEXT ========== //
  // Atributos
  const pagination = paginationStore(state => state.pagination);
  // Metodo
  const setPagination = paginationStore(state => state.setPagination);

  // Lammada al metodo para la creacion de las columnas y la optimizacion de la tabla
  const columns = useMemo(
    () =>
      UsersColumns({
        handleShowModal,
      }),
    [handleShowModal]
  );

  // Metodo para crear la tabla de TanStack-Table
  const usersTable = useReactTable({
    data: data,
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
    getRowId: row => row.id_usuario.toString(),
  });

  return (
    // Renderizado de la tabla
    <table className="min-w-full divide-y divide-[var(--gradient-button-gold)] border-gradient rounded">
      {/* Cabecera de la tabla */}
      <thead className="bg-[var(--negro-500)] border-lt-2">
        {/* Fila de la cabecera */}
        {usersTable.getHeaderGroups().map(headerGroup => (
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
        {usersTable.getRowModel().rows.map(row => (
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

export default UsersTable;
