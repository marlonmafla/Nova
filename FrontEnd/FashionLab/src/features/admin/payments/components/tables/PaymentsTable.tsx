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
// Payments
import { PaymentsColumns } from '@/features/admin/payments/utils/paymentsColumns';
import { IGetPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/IGetPaymentsDTO';
// Shared
import { IGeneralTable } from '@/shared/interfaces/tables/IGeneralTable';

// Componente de abonos
const PaymentsTable: React.FC<IGeneralTable<IGetPaymentsDTO>> = ({
  data,
  order,
  setOrder,
  handleShowModal,
}) => {
  // Lammada al metodo para la creacion de las columnas y la optimizacion de la tabla
  const columns = useMemo(
    () =>
      PaymentsColumns({
        handleShowModal,
      }),
    [handleShowModal]
  );

  // Metodo para crear la tabla de TanStack-Table
  const paymentsTable = useReactTable({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getRowId: row => row.codigo_abono.toString(),
  });

  return (
    // Renderizado de la tabla
    <table className="min-w-full divide-y divide-[var(--gradient-button-gold)] border-gradient rounded">
      {/* Cabecera de la tabla */}
      <thead className="bg-[var(--negro-500)] border-lt-2">
        {/* Fila de la cabecera */}
        {paymentsTable.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {/* Espacio de cada columna de la cabecera */}
            {headerGroup.headers.map(header => (
              <th
                key={header.id}
                onClick={() =>
                  ['cliente', 'monto', 'fecha_abono'].includes(String(header.id))
                    ? order == header.id
                      ? setOrder('-' + header.id)
                      : setOrder(header.id)
                    : ''
                }
                className={`
                  py-4 border-lt-2 px-5
                  ${['PDF', 'detalles', 'acciones'].includes(header.column.columnDef.id || '') ? 'px-2 text-center w-px' : ''} ${header.column.columnDef.id == 'estado' ? 'px-2 text-center' : ''} 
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
        {paymentsTable.getRowModel().rows.map(row => (
          <tr key={row.id} className="hover:bg-[var(--color-300-alpha)]">
            {/* Espacio de cada columna del cuerpo */}
            {row.getVisibleCells().map(cell => (
              <td
                key={cell.id}
                className={`
                  px-5 py-4 whitespace-nowrap text-xs truncate max-w-xs
                  ${['PDF', 'detalles', 'acciones'].includes(cell.column.columnDef.id || '') ? 'px-2 text-center' : ''} ${cell.column.columnDef.id == 'estado' ? 'px-2 text-center' : ''} 
                `}
                title={`${['PDF', 'detalles', 'acciones'].includes(cell.column.columnDef.id || '') ? '' : String(cell.getValue())}`}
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

export default PaymentsTable;
