// TanStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Refunds
import { ICreditsModel } from '@/features/admin/credits/interfaces/ICreditsModel';
import { ICreditsColumns } from '@/features/admin/credits/interfaces/tables/ICreditsColumns';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import StatusBadge from '@/shared/components/tables/StatusBadge';
import { formatDateTime } from '@/shared/hooks/formatDateTime';
import PaymentButton from '@/shared/components/buttons/PaymentButton';
import { Link } from 'react-router-dom';

// Método para construir la tabla
const columnHelper = createColumnHelper<ICreditsModel>();

// Estructura de las columnas de la tabla (cabecera y cuerpo)
export const CreditsColumns = ({ handleShowModal }: ICreditsColumns) => {
  return [
    columnHelper.accessor('codigo_cartera', {
      header: () => <HeaderDivision text="Código" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('codigo_venta', {
      header: () => <HeaderDivision text="Código venta" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('fecha_emision', {
      header: () => <HeaderDivision text="Fecha emisión" />,
      cell: info => <span className="text-[var(--color-70)] text-sm"> {formatDateTime(info.getValue())}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('saldo_pagar', {
      header: () => <HeaderDivision text="Saldo a pagar" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.display({
      id: 'abono',
      header: () => <span className="text-gradient uppercase text-xs text-center">Abono</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <Link to="/admin/payments">
            <PaymentButton action={() => { }} />
          </Link>
        </div>
      ),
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
            action={() => handleShowModal(info.row.original.codigo_cartera, 'details')}
          />
        </div>
      ),
    }),
  ];
};
