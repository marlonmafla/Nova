// Providers
import { useProvidersRef } from '@/features/admin/providers/hooks/useProvidersRef';

// Metodo para vaciar las referencias de providerRef con los datos del proveedor
export const useEmptyTheProvidersRef = () => {
  const providersRef = useProvidersRef();

  return () => {
    providersRef.id_proveedor.current && (providersRef.id_proveedor.current.value = '');
    providersRef.tipo_persona.current && (providersRef.tipo_persona.current.value = '');
    providersRef.razon_social.current && (providersRef.razon_social.current.value = '');
    providersRef.tipo_documento.current && (providersRef.tipo_documento.current.value = '');
    providersRef.documento.current && (providersRef.documento.current.value = '');
    providersRef.contacto.current && (providersRef.contacto.current.value = '');
    providersRef.correo.current && (providersRef.correo.current.value = '');
    providersRef.telefono.current && (providersRef.telefono.current.value = '');
    providersRef.pais.current && (providersRef.pais.current.value = '');
    providersRef.departamento.current && (providersRef.departamento.current.value = '');
    providersRef.ciudad.current && (providersRef.ciudad.current.value = '');
    providersRef.direccion.current && (providersRef.direccion.current.value = '');
    providersRef.estado.current && (providersRef.estado.current.value = '');
  };
};
