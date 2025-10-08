import React, { useMemo, useState } from 'react';
import { flexRender, getCoreRowModel, SortingState, useReactTable } from '@tanstack/react-table';
import { IProductsAddedTableProps } from '@/shared/interfaces/tables/IProductsAddedTableProps';
import { getProductsAddedColumns } from '@/shared/utils/getProductsAddedColumns';

const ProductsAddedTable: React.FC<IProductsAddedTableProps> = ({ productsData }) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const handleRemove = (id: number, type: string) => {
    console.log(id);
  };

  const columns = useMemo(() => getProductsAddedColumns(handleRemove), []);

  const productsTable = useReactTable({
    data: productsData,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
  });

  const total = productsData.reduce((acc, item) => acc + (item.total ?? 0), 0);

  return (
    <table className="min-w-full divide-y divide-[var(--gradient-button-gold)] border-gradient rounded">
      <thead className="bg-[var(--negro-500)] border-lt-2">
        {productsTable.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map(header => (
              <th
                key={header.id}
                onClick={
                  header.column.getCanSort() ? () => header.column.toggleSorting() : undefined
                }
                className={`${['acciones'].includes(header.column.columnDef.id || '') ? 'px-2 text-center' : 'px-5 text-left'} text-gradient text-xs py-4 border-lt-2`}
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody className="bg-[var(--negro-400)] border-b divide-y divide-[var(--negro-300)]">
        {productsTable.getRowModel().rows.map(row => (
          <tr key={row.id} className="hover:bg-[var(--color-300-alpha)] text-[var(--color-70)]">
            {row.getVisibleCells().map(cell => (
              <td
                key={cell.id}
                className={`${['acciones'].includes(cell.column.columnDef.id || '') ? 'px-2 text-end' : ''} px-5 py-4 text-xs truncate max-w-xs`}
                title={`${['acciones'].includes(cell.column.columnDef.id || '') ? '' : String(cell.getValue())}`}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>

      <tfoot>
        <tr>
          <td
            colSpan={columns.length - 1}
            className="text-right px-5 py-4 text-xs text-[var(--color-70)]"
          >
            Total:
          </td>
          <td className="px-1 py-4 text-sm text-[var(--color-300)]">${total.toLocaleString()}</td>
        </tr>
      </tfoot>
    </table>
  );
};

export default ProductsAddedTable;
