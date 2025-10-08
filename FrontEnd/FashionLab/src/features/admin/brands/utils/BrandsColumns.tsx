// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Brands
import { IGetBrandsDTO } from '@/features/admin/brands/interfaces/DTOs/IGetBrandsDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetBrandsDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const BrandsColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('codigo_marcas', {
      header: () => <HeaderDivision text="Código de Marca" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('nombre', {
      header: () => <HeaderDivision text="Nombre" />,
      cell: info => <span className="text-[var(--color-70)] text-sm">{info.getValue()}</span>,
      enableSorting: true,
    }),
    
    
      

    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <DetailsButton
            action={() => handleShowModal(Number(info.row.original.codigo_marcas), 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          <ModifyButton action={() => handleShowModal(Number(info.row.original.codigo_marcas), 'modify')} />
          <DeleteButton action={() => handleShowModal(Number(info.row.original.codigo_marcas), 'delete')} />
        </span>
      ),
    }),
  ];
};
