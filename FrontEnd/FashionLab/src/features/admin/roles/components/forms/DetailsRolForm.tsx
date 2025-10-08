// React
import React, { useRef, useState } from 'react';
// Users
import { IDetailsRolForm } from '@/features/admin/roles/interfaces/forms/IDetailsRolForm';
// Permisos
import { IPermissionsModel } from '@/features/admin/roles/interfaces/IPermissionsModel';

// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import GeneralLabel from '@/shared/components/forms/Label';
import InputContainer from '@/shared/components/forms/InputContainer';
import Pagination from '@/shared/components/tables/Pagination';
import ChangeStateButton from '@/shared/components/buttons/ChangeStateButton';
const DetailsRolForm: React.FC<IDetailsRolForm> = ({
  rolesRef,
  showDetailsModal,
  actionOnClose,
}) => {
  const [updatedPermissionsData, setUpdatedPermissionsData] =
    useState<IPermissionsModel[]>(permissionsData);
  const searchPermissionsRef = useRef<HTMLInputElement | null>(null);

  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 15 });
  const lastIndex = (pagination.pageIndex + 1) * pagination.pageSize;
  const firstIndex = lastIndex - pagination.pageSize;

  const handleSearchPermissions = () => {
    let filteredPermissionsData = permissionsData;

    const searchPermissions = searchPermissionsRef.current?.value || '';
    if (searchPermissions) {
      filteredPermissionsData = filteredPermissionsData.filter(item =>
        item.nombre.toLowerCase().includes(searchPermissions.toLowerCase())
      );
    }

    setUpdatedPermissionsData(filteredPermissionsData);
  };

  // Renderizado del formulario de roles
  return (
    <BaseForm
      title={rolesRef.nombre.current?.value || 'Detalles rol'}
      showModal={showDetailsModal}
      actionOnClose={actionOnClose}
    >
      <InputContainer>
        <GeneralLabel text="Nombre" />
        <SearchBar
          placeholder="Nombre"
          type="text"
          ref={rolesRef.nombre}
          required={true}
          disabled
        />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Descripción" />
        <SearchBar
          placeholder="Descripcion"
          type="text"
          ref={rolesRef.descripcion}
          required={true}
          disabled={true}
        />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Fecha Creación" />
        <SearchBar
          placeholder="Fecha Creación"
          type="text"
          ref={rolesRef.createat}
          required={true}
          disabled={true}
        />
      </InputContainer>
      <InputContainer>
        <GeneralLabel text="Fecha Actualización" />
        <SearchBar
          placeholder="Fecha Actualización"
          type="text"
          ref={rolesRef.updateat}
          required={true}
          disabled={true}
        />
      </InputContainer>

     <div className="flex flex-col items-center bg-[var(--negro-450)] border-gradient border-y-1 p-4 pt-0 py-3">
        <h3 className="text-center text-[var(--color-50)] font-bold text-lg my-2">Permisos asignados</h3>

        {/* Lista de permisos */}
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 py-2 border-y-1 border-gradient bg-[var(--negro-300)] w-150 px-2">
          {updatedPermissionsData.slice(firstIndex, lastIndex).map(element => (
            <div key={element.id_permiso} className="flex flex-col items-center w-[18%] min-w-[100px]">
              <GeneralLabel text={element.nombre} />
              <ChangeStateButton state={element.state} action={state => console.log(state)} />
            </div>
          ))}
        </div>
      </div>
    </BaseForm>
  );
};

export default DetailsRolForm;

const permissionsData: IPermissionsModel[] = [
  { id_permiso: 1, nombre: 'Roles', state: false },
  { id_permiso: 2, nombre: 'Clientes', state: false },
  { id_permiso: 3, nombre: 'Pedidos', state: false },
  { id_permiso: 4, nombre: 'Productos', state: false },
  { id_permiso: 5, nombre: 'Devoluciones', state: false },
  { id_permiso: 6, nombre: 'Cartera', state: false },
  { id_permiso: 7, nombre: 'Usuarios', state: false },
  { id_permiso: 8, nombre: 'Marcas', state: false },
  { id_permiso: 9, nombre: 'Tallas', state: false },
  { id_permiso: 10, nombre: 'Proveedores', state: false },
  { id_permiso: 11, nombre: 'C.Producto', state: false },
  { id_permiso: 12, nombre: 'Dashboard', state: false },
  { id_permiso: 13, nombre: 'Compras', state: false },
  { id_permiso: 14, nombre: 'Colores', state: false },
  { id_permiso: 15, nombre: 'Ventas', state: false },
];
