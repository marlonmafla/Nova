// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Payments
import { IGetPaymentsDTO } from '@/features/admin/payments/interfaces/DTOs/IGetPaymentsDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import PDFIcon from '@/shared/components/buttons/PDFButton';
import CheckIcon from '@/shared/components/buttons/CheckButton';
import XMarkIcon from '@/shared/components/buttons/XMarkButton';
import XMarkShapeButton from '@/shared/components/buttons/XMarkShapeButton';
import StatusBadge from '@/shared/components/tables/StatusBadge';
import { formatDateTime } from '@/shared/hooks/formatDateTime';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';
import ForbiddenButton from '@/shared/components/buttons/ForbiddenButton';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetPaymentsDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const PaymentsColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('cliente', {
      header: () => <HeaderDivision text="Cliente" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('monto', {
      header: () => <HeaderDivision text="Monto" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('fecha_abono', {
      header: () => <HeaderDivision text="Fecha" />,
      cell: info => (
        <span className="text-[var(--color-70)] text-sm">{formatDateTime(info.getValue())}</span>
      ),
      enableSorting: true,
    }),
    columnHelper.display({
      id: 'estado',
      header: () => <span className="text-gradient uppercase text-xs text-center">Estado</span>,
      cell: info => {
        switch (info.row.original.estado) {
          case 'Pendiente':
            return (
              <StatusBadge
                text={info.row.original.estado}
                bgcolor="var(--estado-pendiente-bg)"
                color="var(--estado-pendiente-txt)"
              />
            );
          case 'Aprobado':
            return (
              <StatusBadge
                text={info.row.original.estado}
                bgcolor="var(--estado-aprobado-bg)"
                color="var(--estado-aprobado-txt)"
              />
            );
          case 'Rechazado':
            return (
              <StatusBadge
                text={info.row.original.estado}
                bgcolor="var(--estado-rechazado-bg)"
                color="var(--estado-rechazado-txt)"
              />
            );
          case 'Anulado':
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
      id: 'PDF',
      header: () => <span className="text-gradient uppercase text-xs text-center">Informes</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <PDFIcon action={() => handleShowModal(info.row.original.codigo_abono, 'PDF')} />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <DetailsButton
            action={() => handleShowModal(info.row.original.codigo_abono, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          {info.row.original.estado == 'Anulado' ? (
            <ForbiddenButton
              action={() => handleShowModal(info.row.original.codigo_abono, 'noActions')}
            />
          ) : (
            <>
              {['Aprobado', 'Rechazado'].includes(info.row.original.estado) ? (
                ''
              ) : (
                <>
                  <CheckIcon
                    action={() =>
                      handleShowModal(
                        info.row.original.codigo_abono,
                        'accept',
                        info.row.original.estado
                      )
                    }
                  />
                  <XMarkIcon
                    action={() =>
                      handleShowModal(
                        info.row.original.codigo_abono,
                        'reject',
                        info.row.original.estado
                      )
                    }
                  />
                </>
              )}
              {['Pendiente', 'Aprobado', 'Rechazado'].includes(info.row.original.estado) ? (
                <XMarkShapeButton
                  action={() =>
                    handleShowModal(
                      info.row.original.codigo_abono,
                      'cancellate',
                      info.row.original.estado
                    )
                  }
                />
              ) : (
                ''
              )}
            </>
          )}
        </span>
      ),
    }),
  ];
};
