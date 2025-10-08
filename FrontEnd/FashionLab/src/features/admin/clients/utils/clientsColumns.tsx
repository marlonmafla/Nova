// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Clientes
import { IClientsModel } from '@/features/admin/clients/interfaces/IClientsModel';
import { IClientsColumns } from '@/features/admin/clients/interfaces/tables/IClientsColumns';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import { deleteAlert } from '@/shared/sweet/DeleteAlert';

const columnHelper = createColumnHelper<IClientsModel>();

export const ClientsColumns = ({ handleShowModal }: IClientsColumns) => {
  return [
    columnHelper.accessor('documento', {
      header: () => <HeaderDivision text="Documento" />,
      cell: info => (
        <span className="text-[var(--color-70)] text-sm">{String(info.getValue())}</span>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor('nombre', {
      header: () => <HeaderDivision text="Nombre" />,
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
        <div className="flex justify-center items-center">
          <ChangeStateButton
            state={info.row.original.estado}
            action={() => handleShowModal(info.row.original.id_cliente, 'changeState')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <DetailsButton action={() => handleShowModal(info.row.original.id_cliente, 'details')} />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-2">
          <ModifyButton action={() => handleShowModal(info.row.original.id_cliente, 'modify')} />
          <DeleteButton
            action={() =>
              deleteAlert(
                '¿Eliminar cliente?',
                'Cliente elimonado con exito.',
                '¡Esta acción no se puede deshacer!',
                'Sí, eliminar',
                '¡Eliminado correctamente!',
                () => handleShowModal(info.row.original.id_cliente, 'delete')
              )
            }
          />
        </span>
      ),
    }),
  ];
};
