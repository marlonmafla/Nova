// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Products
import { IGetProductsDTO } from '../interfaces/DTOs/IGetProductsDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetProductsDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const ProductsColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('codigo_productos', {
      header: () => <HeaderDivision text="Codigo" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),

    columnHelper.accessor('nombre', {
      header: () => <HeaderDivision text="Nombre" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),

    columnHelper.accessor('referencia', {
      header: () => <HeaderDivision text="Referencia" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),

    columnHelper.accessor('precio_unitario', {
      header: () => <HeaderDivision text="Precio unitario" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),

    columnHelper.display({
      id: 'estado',
      header: () => <span className="text-gradient uppercase text-xs text-center">Estado</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <ChangeStateButton
            state={Boolean(info.row.original.estado)}
            action={() =>
              handleShowModal(
                info.row.original.codigo_productos,
                'changeState',
                info.row.original.estado
              )
            }
          />
        </div>
      ),
    }),
    columnHelper.accessor('total', {
      header: () => <HeaderDivision text="Total" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),



    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <DetailsButton
            action={() => handleShowModal(info.row.original.codigo_productos, 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          <ModifyButton action={() => handleShowModal(info.row.original.codigo_productos, 'modify')} />
          <DeleteButton action={() => handleShowModal(info.row.original.codigo_productos, 'delete')} />
        </span>
      ),
    }),
  ];
};
