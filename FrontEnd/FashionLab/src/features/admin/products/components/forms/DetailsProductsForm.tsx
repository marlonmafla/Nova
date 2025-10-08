// React
import { useEffect, useState } from 'react';
// Products
import { IDetailsProductsForm } from '@/features/admin/products/interfaces/forms/IDetailsProductsForm';
import { productsStore } from '@/features/admin/products/context/productsStore';
// Shared
import SearchBar from '@/shared/components/inputs/SearchBar';
import BaseForm from '@/shared/components/forms/BaseForm';
import InputContainer from '@/shared/components/forms/InputContainer';
import GeneralLabel from '@/shared/components/forms/Label';
import GeolocationMap from '@/shared/components/geolocation/GeolocationMap';
import AddButton from '@/shared/components/buttons/AddButton';
import { getDataService } from '@/shared/services/getDataService';
import { IUbication } from '@/shared/interfaces/geolocation/IUbication';
import { errorAlert } from '@/shared/sweet/ErrorAlert';

const DetailsProductsForm: React.FC<IDetailsProductsForm> = ({
  codigo_productos,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para guardar la ubicacion del producto
  const [ubication, setUbication] = useState<IUbication | null>(null);

  // ========== CONTEXT ========== //
  // Atributos
  const product = productsStore(state => state.product);
  // Metodos
  const getProductById = productsStore(state => state.getProductById);

  // ========== USESTATE ========== //
  // Efecto para obtener el producto por ID
  useEffect(() => {
    if (showDetailsModal) {
      getProductById(codigo_productos);
    }
  }, [showDetailsModal, codigo_productos, getProductById]);

  // Efecto para obtener la ubicacion del producto


  // ========== HANDLERS ========== //
  // Metodo para obtener la ubicacion del mapa




  // Renderizado del formulario de productos
  return (
    <>
      {product && (
        <BaseForm
          title="Detalles del producto"
          showModal={showDetailsModal}
          actionOnClose={actionOnClose}
          actionButtons={
            <AddButton text="Cerrar" action={actionOnClose}/>
          }

        >
          <InputContainer>
            <GeneralLabel text="codigo_productos" />
            <SearchBar
              placeholder="codigo_productos"
              type="text"
              value={product.codigo_productos}
              disabled={true}
            />
          </InputContainer>



          <InputContainer>
            <GeneralLabel text="nombre" />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="text"
              value={product.nombre}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="refencia" />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="text"
              value={product.referencia}
              disabled={true}
            />
          </InputContainer>



          <InputContainer>
            <GeneralLabel text="precio_unitario" />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="number"
              value={product.precio_unitario}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="estado" />
            <SearchBar
              placeholder="EJ: Supreme Logistics SAS"
              type="text"
              value={product.estado}
              disabled={true}
            />
          </InputContainer>


       




        </BaseForm>
      )}
    </>
  );
};

export default DetailsProductsForm;
