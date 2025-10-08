// React
import { useEffect, useState } from 'react';
// Providers
import { IDetailsProviderForm } from '@/features/admin/providers/interfaces/forms/IDetailsProviderForm';
import { providersStore } from '@/features/admin/providers/context/providersStore';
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

const DetailsProviderForm: React.FC<IDetailsProviderForm> = ({
  providerId,
  showDetailsModal,
  actionOnClose,
}) => {
  // ========== USESTATE ========== //
  // Estado para guardar la ubicacion del proveedor
  const [ubication, setUbication] = useState<IUbication | null>(null);

  // ========== CONTEXT ========== //
  // Atributos
  const provider = providersStore(state => state.provider);
  // Metodos
  const getProviderById = providersStore(state => state.getProviderById);

  // ========== USESTATE ========== //
  // Efecto para obtener el proveedor por ID
  useEffect(() => {
    if (showDetailsModal) {
      getProviderById(providerId);
    }
  }, [showDetailsModal, providerId, getProviderById]);

  // Efecto para obtener la ubicacion del proveedor
  useEffect(() => {
    if (!provider) return setUbication(null);
    handleGetUbication();
  }, [provider]);

  // ========== HANDLERS ========== //
  // Metodo para obtener la ubicacion del mapa
  const handleGetUbication = async () => {
    const address = `${provider?.direccion}, ${provider?.ciudad}, ${provider?.departamento}, ${provider?.pais}`;
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;

    try {
      const data = await getDataService<IUbication[]>(url);
      if (data.length > 0) {
        const ubicationData = data[0];
        setUbication({
          display_name: ubicationData.display_name,
          lat: ubicationData.lat,
          lon: ubicationData.lon,
        });
      } else {
        errorAlert(
          'Ubicación no encontrada',
          'No se ha podido cargar la ubicacion del proveedor',
          () => {}
        );
      }
    } catch (error) {}
  };

  // Renderizado del formulario de proveedores
  return (
    <>
      {provider && (
        <BaseForm
          title={provider?.razon_social || 'Detalles proveedor'}
          showModal={showDetailsModal}
          actionOnClose={actionOnClose}
        >
          <InputContainer>
            <GeneralLabel text="Tipo de documento" />
            <SearchBar
              placeholder="Tipo documento"
              type="text"
              value={provider.tipo_documento}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Documento" />
            <SearchBar
              placeholder="Documento"
              type="number"
              value={provider.documento}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Razón social" />
            <SearchBar
              placeholder="Razon social"
              type="text"
              value={provider.razon_social}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Contacto" />
            <SearchBar
              placeholder="Contacto"
              type="text"
              value={provider.contacto}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Correo" />
            <SearchBar placeholder="Correo" type="email" value={provider.correo} disabled={true} />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Teléfono" />
            <SearchBar
              placeholder="Telefono"
              type="number"
              value={provider.telefono}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="País" />
            <SearchBar placeholder="País" type="text" value={provider.pais} disabled={true} />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Departamento" />
            <SearchBar
              placeholder="EJ: Antioquia"
              type="text"
              value={provider.departamento}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Ciudad" />
            <SearchBar
              placeholder="EJ: Medellín"
              type="text"
              value={provider.ciudad}
              disabled={true}
            />
          </InputContainer>

          <InputContainer>
            <GeneralLabel text="Dirección" />
            <SearchBar
              placeholder="EJ: Calle 101"
              type="text"
              value={provider.direccion}
              disabled={true}
            />
          </InputContainer>
          {ubication && (
            <div className="flex flex-col gap-4 w-100">
              <GeolocationMap
                lat={ubication.lat}
                lon={ubication.lon}
                display_name={ubication.display_name}
              />

              <AddButton
                text="Ver en Google Maps"
                icon="grommet-icons:map"
                action={() =>
                  window.open(
                    `https://www.google.com/maps/search/?api=1&query=${ubication.lat},${ubication.lon}`,
                    '_blank',
                    'noopener,noreferrer'
                  )
                }
              />
            </div>
          )}
        </BaseForm>
      )}
    </>
  );
};

export default DetailsProviderForm;
