// Providers
import { IProvidersRef } from '@/features/admin/providers/interfaces/refs/IProvidersRef';
import { ISendProviderDTO } from '@/features/admin/providers/interfaces/DTOs/ISendProviderDTO';
// Shared
import { enumDocumentType } from '@/shared/interfaces/enums/enumDocumentType';

// Metodo para obtener los valores de las referencias
export const getValuesFromProvidersRef = (providersRef: IProvidersRef) => {
  const tipo_persona = providersRef.tipo_persona.current?.value.trim() as enumDocumentType;
  const razon_social = providersRef.razon_social.current?.value.trim() || '';
  const tipo_documento = providersRef.tipo_documento.current?.value.trim() as enumDocumentType;
  const documento = providersRef.documento.current?.value.trim() || '';
  const contacto = providersRef.contacto.current?.value.trim() || '';
  const correo = providersRef.correo.current?.value.trim().toLocaleLowerCase() || '';
  const telefono = providersRef.telefono.current?.value.trim() || '';
  const pais = providersRef.pais.current?.value.trim() || '';
  const departamento = providersRef.departamento.current?.value.trim() || '';
  const ciudad = providersRef.ciudad.current?.value.trim() || '';
  const direccion = providersRef.direccion.current?.value.trim() || '';

  const providerData: ISendProviderDTO = {
    tipo_persona,
    razon_social,
    tipo_documento,
    documento,
    contacto,
    correo,
    telefono,
    pais,
    departamento,
    ciudad,
    direccion,
  };

  return providerData;
};
