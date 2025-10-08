// Providers
import { IProvidersModel } from '@/features/admin/providers/models/IProvidersModel';
import { IProvidersRef } from '@/features/admin/providers/interfaces/refs/IProvidersRef';

// Metodo para llenar las referencias de providerRef con los datos del proveedor
export const fillOutTheProvidersRef = (provider: IProvidersModel, providersRef: IProvidersRef) => {
  providersRef.id_proveedor.current &&
    (providersRef.id_proveedor.current.value = String(provider.id_proveedor) ?? null);
  providersRef.tipo_persona.current &&
    (providersRef.tipo_persona.current.value = provider.tipo_persona ?? null);
  providersRef.razon_social.current &&
    (providersRef.razon_social.current.value = provider.razon_social ?? null);
  providersRef.tipo_documento.current &&
    (providersRef.tipo_documento.current.value = provider.tipo_documento ?? null);
  providersRef.documento.current &&
    (providersRef.documento.current.value = String(provider.documento) ?? null);
  providersRef.contacto.current &&
    (providersRef.contacto.current.value = String(provider.contacto) ?? null);
  providersRef.correo.current && (providersRef.correo.current.value = provider.correo ?? null);
  providersRef.telefono.current &&
    (providersRef.telefono.current.value = String(provider.telefono) ?? null);
  providersRef.pais.current && (providersRef.pais.current.value = provider.pais ?? null);
  providersRef.departamento.current &&
    (providersRef.departamento.current.value = provider.departamento ?? null);
  providersRef.ciudad.current && (providersRef.ciudad.current.value = provider.ciudad ?? null);
  providersRef.direccion.current &&
    (providersRef.direccion.current.value = provider.direccion ?? null);
  providersRef.estado.current &&
    (providersRef.estado.current.value = String(provider.estado) ?? null);
};
