// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Colors
import { IGetColorsDTO } from '@/features/admin/colors/interfaces/DTOs/IGetColorsDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetColorsDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const ColorsColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('codigo_color', {
      header: () => <HeaderDivision text="Código de Color" />,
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
            action={() => handleShowModal(Number(info.row.original.codigo_color), 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          <ModifyButton action={() => handleShowModal(Number(info.row.original.codigo_color), 'modify', info.row.original.id)} />
          <DeleteButton action={() => handleShowModal(Number(info.row.original.codigo_color), 'delete', info.row.original.id)} />
        </span>
      ),
    }),
  ];
};
