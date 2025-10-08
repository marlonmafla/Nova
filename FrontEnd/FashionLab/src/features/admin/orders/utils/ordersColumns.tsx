// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Pedidos
import { IOrdersModel } from '@/features/admin/orders/interfaces/IOrdersModel';
import { IOrdersColumns } from '@/features/admin/orders/interfaces/tables/IOrdersColumns';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import StatusBadge from '@/shared/components/tables/StatusBadge';
import { formatDateTime } from '@/shared/hooks/formatDateTime';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';
import XMarkShapeButton from '@/shared/components/buttons/XMarkShapeButton';

const columnHelper = createColumnHelper<IOrdersModel>();

export const OrdersColumns = ({ handleShowModal }: IOrdersColumns) => {
  return [
    columnHelper.accessor('codigo_venta', {
      header: () => <HeaderDivision text="Código" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('id_cliente', {
      header: () => <HeaderDivision text="Cliente" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('fecha_venta', {
      header: () => <HeaderDivision text="Fecha" />,
      cell: info => (
        <span className="text-[var(--color-70)] text-sm">{formatDateTime(info.getValue())}</span>
      ),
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
        const estado = info.row.original.estado;

        let color = '';
        let bgcolor = '';

        switch (estado) {
          case 'Realizado':
            color = 'var(--estado-realizada-txt)';
            bgcolor = 'var(--estado-realizada-bg)';
            break;
          case 'Anulado':
            color = 'var(--estado-anulada-txt)';
            bgcolor = 'var(--estado-anulada-bg)';
            break;
          case 'Pendiente':
            color = 'var(--estado-pendiente-txt)';
            bgcolor = 'var(--estado-pendiente-bg)';
            break;
          case 'En preparacion':
            color = 'var(--estado-en_preparacion-txt)';
            bgcolor = 'var(--estado-en_preparacion-bg)';
            break;
          case 'Por recoger':
            color = 'var(--estado-por_recoger-txt)';
            bgcolor = 'var(--estado-por_recoger-bg)';
            break;
          default:
            color = 'var(--estado-cancelada-txt)';
            bgcolor = 'var(--estado-cancelada-bg)';
            break;
        }

        return (
          <div className="flex justify-center items-center">
            <StatusBadge text={estado.toString()} color={color} bgcolor={bgcolor} />
          </div>
        );
      },
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <DetailsButton
            action={() => handleShowModal(info.row.original.codigo_venta, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-2">
          <XMarkShapeButton
            action={() =>
              deleteAlert(
                '¿Anular pedido?',
                'Pedido anulado correctamente.',
                '¡Esta acción no se puede deshacer!',
                'Sí, anular',
                '¡Anulado correctamente!',
                () => handleShowModal(info.row.original.codigo_venta, 'delete')
              )
            }
          />
        </span>
      ),
    }),
  ];
};
