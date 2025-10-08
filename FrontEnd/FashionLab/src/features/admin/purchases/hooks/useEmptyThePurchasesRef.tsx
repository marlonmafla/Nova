import { usePurchasesRef } from '@/features/admin/purchases/hooks/usePurchasesRef';

export const useEmptyThePurchasesRef = () => {
  const purchasesRef = usePurchasesRef();
  return () => {
    purchasesRef.codigo_compra.current && (purchasesRef.codigo_compra.current.value = '');
    purchasesRef.fecha_compra.current && (purchasesRef.fecha_compra.current.value = '');
    purchasesRef.fecha_registro.current && (purchasesRef.fecha_registro.current.value = '');
    purchasesRef.id_proveedor.current && (purchasesRef.id_proveedor.current.value = '');
    purchasesRef.total.current && (purchasesRef.total.current.value = '');
    purchasesRef.estado.current && (purchasesRef.estado.current.value = '');
  };
};
