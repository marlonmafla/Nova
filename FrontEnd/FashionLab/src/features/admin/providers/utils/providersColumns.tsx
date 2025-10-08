// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Providers
import { IGetProvidersDTO } from '@/features/admin/providers/interfaces/DTOs/IGetProvidersDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetProvidersDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const ProvidersColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('documento', {
      header: () => <HeaderDivision text="Documento" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('razon_social', {
      header: () => <HeaderDivision text="Razón social" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('correo', {
      header: () => <HeaderDivision text="Correo" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('telefono', {
      header: () => <HeaderDivision text="Teléfono" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.display({
      id: 'estado',
      header: () => <span className="text-gradient uppercase text-xs text-center">Estado</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <ChangeStateButton
            state={info.row.original.estado}
            action={() =>
              handleShowModal(
                info.row.original.id_proveedor,
                'changeState',
                info.row.original.estado
              )
            }
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <DetailsButton
            action={() => handleShowModal(info.row.original.id_proveedor, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          <ModifyButton action={() => handleShowModal(info.row.original.id_proveedor, 'modify')} />
          <DeleteButton action={() => handleShowModal(info.row.original.id_proveedor, 'delete')} />
        </span>
      ),
    }),
  ];
};
