// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Categories
import { IGetCategoryDTO } from '@/features/admin/category/interfaces/DTOs/IGetCategoryDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetCategoryDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const CategoryColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('codigo_categoria', {
      header: () => <HeaderDivision text="Codigo" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('nombre', {
      header: () => <HeaderDivision text="Nombre" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('descripcion_ca', {
      header: () => <HeaderDivision text="Descripción" />,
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
                info.row.original.codigo_categoria,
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
            action={() => handleShowModal(info.row.original.codigo_categoria, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          <ModifyButton action={() => handleShowModal(info.row.original.codigo_categoria, 'modify')} />
          <DeleteButton action={() => handleShowModal(info.row.original.codigo_categoria, 'delete')} />
        </span>
      ),
    }),
  ];
};
