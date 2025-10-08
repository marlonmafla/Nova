// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Purchases
import { IGetPurchasesDTO } from '@/features/admin/purchases/interfaces/DTOs/IGetPurchasesDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import PDFIcon from '@/shared/components/buttons/PDFButton';
import XMarkShapeButton from '@/shared/components/buttons/XMarkShapeButton';
import StatusBadge from '@/shared/components/tables/StatusBadge';
import { formatDateTime } from '@/shared/hooks/formatDateTime';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';
import ForbiddenButton from '@/shared/components/buttons/ForbiddenButton';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetPurchasesDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const PurchasesColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('proveedor', {
      header: () => <HeaderDivision text="Proveedor" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('total', {
      header: () => <HeaderDivision text="Total" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('fecha_compra', {
      header: () => <HeaderDivision text="Fecha de compra" />,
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
      id: 'PDF',
      header: () => (
        <span className="text-gradient uppercase text-xs text-center gap-3">Informes</span>
      ),
      cell: info => (
        <div className="flex justify-center items-center">
          <PDFIcon action={() => handleShowModal(info.row.original.codigo_compra, 'PDF')} />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <DetailsButton
            action={() => handleShowModal(info.row.original.codigo_compra, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Anular</span>,
      cell: info => {
        if (info.row.original.estado == 'Anulada') {
          return (
            <span className="flex justify-center items-center gap-3">
              <ForbiddenButton
                action={() => handleShowModal(info.row.original.codigo_compra, 'noActions')}
              />
            </span>
          );
        } else {
          return (
            <span className="flex justify-center items-center gap-2">
              <XMarkShapeButton
                action={() =>
                  handleShowModal(
                    info.row.original.codigo_compra,
                    'setNull',
                    info.row.original.estado
                  )
                }
              />
            </span>
          );
        }
      },
    }),
  ];
};
