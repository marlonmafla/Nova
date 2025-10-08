// TankStack-Table
import { createColumnHelper } from '@tanstack/react-table';
// Sizes
import { IGetSizesDTO } from '@/features/admin/sizes/interfaces/DTOs/IGetSizesDTO';
// Shared
import DetailsButton from '@/shared/components/buttons/DetailsButton';
import ModifyButton from '@/shared/components/buttons/ModifyButton';
import DeleteButton from '@/shared/components/buttons/DeleteButton';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
import HeaderDivision from '@/shared/components/tables/HeaderDivision';
import { IGeneralColumns } from '@/shared/interfaces/tables/IGeneralColumns';

// Metodo para construir la tabla
const columnHelper = createColumnHelper<IGetSizesDTO>();

// Estructura de las columnas de la tabla (Cabecera y cuerpo)
export const SizesColumns = ({ handleShowModal }: IGeneralColumns) => {
  return [
    columnHelper.accessor('id', {
      header: () => <HeaderDivision text="ID" />,
      cell: info => <span className="text-[var(--color-70)]">{String(info.getValue())}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('name', {
      header: () => <HeaderDivision text="Nombre" />,
      cell: info => <span className="text-[var(--color-70)]">{info.getValue()}</span>,
      enableSorting: true,
    }),
    columnHelper.accessor('description', {
      header: () => <HeaderDivision text="Descripción" />,
      cell: info => (
        <span className="text-[var(--color-70)]">
          {info.getValue() || 'Sin descripción'}
        </span>
      ),
      enableSorting: false,
    }),
    columnHelper.accessor('state', {
      id: 'estado',
      header: () => (
        <span className="text-gradient uppercase text-xs text-center">Estado</span>
      ),
      cell: info => (
        <span className={`px-2.5 py-1.5 rounded-full text-xs font-semibold ring-1 ${info.getValue() ? 'bg-green-50 text-green-700 ring-green-200' : 'bg-red-50 text-red-700 ring-red-200'}`}>
          {info.getValue() ? 'Activo' : 'Inactivo'}
        </span>
      ),
      enableSorting: true,
    }),
    
    
      

    columnHelper.display({
      id: 'detalles',
      header: () => <span className="text-gradient uppercase text-xs text-center">Detalles</span>,
      cell: info => (
        <div className="flex justify-center items-center gap-3">
          <DetailsButton
            action={() => handleShowModal(String((info.row.original as any).id), 'details')}
          />
        </div>
      ),
    }),
    columnHelper.display({
      id: 'acciones',
      header: () => <span className="text-gradient uppercase text-xs text-center">Acciones</span>,
      cell: info => (
        <span className="flex justify-center items-center gap-3">
          <ModifyButton action={() => handleShowModal(String((info.row.original as any).id), 'modify')} />
          <DeleteButton action={() => handleShowModal(String((info.row.original as any).id), 'delete')} />
        </span>
      ),
    }),
  ];
};
