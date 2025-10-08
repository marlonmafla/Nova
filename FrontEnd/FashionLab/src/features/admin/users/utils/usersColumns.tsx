// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Users
import { IGetUsersDTO } from '@/features/admin/users/interfaces/DTOs/IGetUsersDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import PasswordButton from '@/shared/components/buttons/PasswordButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';
import StatusBadge from '@/shared/components/tables/StatusBadge';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetUsersDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const UsersColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('username', {
      header: () => <HeaderDivision text="Username" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('correo', {
      header: () => <HeaderDivision text="Correo" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('rol', {
      header: () => <HeaderDivision text="Rol" />,
      cell: info => {
        if (info.row.original.rol == 'Administrador') {
          return (
            <StatusBadge
              text={info.getValue()}
              color={'var(--estado-realizada-txt)'}
              bgcolor={'var(--estado-realizada-bg)'}
            />
          );
        }
        if (info.row.original.rol == 'Vendedor') {
          return (
            <StatusBadge
              text={info.getValue()}
              color={'var(--estado-en_preparacion-txt)'}
              bgcolor={'var(--estado-en_preparacion-bg)'}
            />
          );
        }
      },
      enableSorting: true,
    }),
    columnHelper.display({
      id: 'estado',
      header: () => <span className="text-gradient uppercase text-xs text-center">Estado</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <ChangeStateButton
            state={info.row.original.estado}
            action={() =>
              handleShowModal(
                info.row.original.id_usuario,
                'changeState',
                info.row.original.estado
              )
            }
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'clave',
      header: () => <span className="text-gradient uppercase text-xs text-center">Clave</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <PasswordButton action={() => handleShowModal(info.row.original.id_usuario, 'password')} />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center">
          <DetailsButton
            action={() => handleShowModal(info.row.original.id_usuario, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-2">
          <ModifyButton action={() => handleShowModal(info.row.original.id_usuario, 'modify')} />
          <DeleteButton action={() => handleShowModal(info.row.original.id_usuario, 'delete')} />
        </span>
      ),
    }),
  ];
};
