// TanStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Refund
import { IRefundsModel } from '@/features/admin/refunds/interfaces/IRefundsModel';
import { IRefundsColumns } from '@/features/admin/refunds/interfaces/tables/IRefundsColumns';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import StatusBadge from '@/shared/components/tables/StatusBadge';
import { formatDateTime } from '@/shared/hooks/formatDateTime';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
import XMarkShapeButton from '@/shared/components/buttons/XMarkShapeButton';


// Método para construir la tabla
const columnHelper = createColumnHelper<IRefundsModel>();

// Estructura de las columnas de la tabla (cabecera y cuerpo)
export const RefundsColumns = ({ handleShowModal }: IRefundsColumns) => {
  return [
    columnHelper.accessor('codigo_devolucion', {
      header: () => <HeaderDivision text="Código" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('codigo_venta', {
      header: () => <HeaderDivision text="Código venta" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('fecha_devolucion', {
      header: () => <HeaderDivision text="Fecha devolución" />,
      cell: info => <span className="text-[var(--color-70)] text-sm"> {formatDateTime(info.getValue())}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('total', {
      header: () => <HeaderDivision text="Total" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.display({
      id: 'estado',
      header: () => <span className="text-gradient uppercase text-xs text-center">Estado</span>,
      cell: info => {
        switch (info.row.original.estado) {
          case 'Realizada':
            return (
              <StatusBadge
                text={info.row.original.estado}
                bgcolor="var(--estado-realizada-bg)"
                color="var(--estado-realizada-txt)"
              />
            );
          case 'Anulada':
            return (
              <StatusBadge
                text={info.row.original.estado}
                bgcolor="var(--estado-anulada-bg)"
                color="var(--estado-anulada-txt)"
              />
            );
          default:
            break;
        }
      },
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <DetailsButton
            action={() => handleShowModal(info.row.original.codigo_devolucion, 'details')}
          />
        </div>
      ),
    }),
     columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Anular</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-2">
          <XMarkShapeButton
            action={() => handleShowModal(info.row.original.codigo_venta, 'setNull')}
          />
        </span>
      ),
    }),
  ];
};
