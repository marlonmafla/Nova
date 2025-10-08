// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Users
import { IRolesModel } from '@/features/admin/roles/interfaces/IRolesModel';
import { IRolesColumns } from '@/features/admin/roles/interfaces/tables/IRolesColumns';

// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import StatusBadge from '@/shared/components/tables/StatusBadge';
import { formatDateTime } from '@/shared/hooks/formatDateTime';


// Metodo para construir la tabla
const columnHelper = createColumnHelper<IRolesModel>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const RolesColumns = ({ handleShowModal }: IRolesColumns) => {
  return [
    columnHelper.accessor('nombre', {
      header: () => <HeaderDivision text="Rol" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('createat', {
      header: () => <HeaderDivision text="Fecha_Creación" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{formatDateTime(info.getValue())}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('updateat', {
      header: () => <HeaderDivision text="Fecha_Actualización" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{formatDateTime(info.getValue())}</span>,
      enableSorting: true,
    }),

    columnHelper.display({
      id: 'estado',
      header: () => <span className="text-gradient uppercase text-xs text-center">Estado</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <ChangeStateButton
            state={info.row.original.estado}
            action={() => handleShowModal(info.row.original.id_rol, 'changeState')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <DetailsButton action={() => handleShowModal(info.row.original.id_rol, 'details')} />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-2">
          <ModifyButton
            action={() => handleShowModal(info.row.original.id_rol, 'modify')}
          />
          <DeleteButton
            action={() => handleShowModal(info.row.original.id_rol, 'delete')}
          />
        </span>
      ),
    }),
  ];
};
