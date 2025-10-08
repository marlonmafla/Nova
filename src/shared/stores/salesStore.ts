import { create } from 'zustand';
import { ISalesModel } from '@/features/admin/sales/interfaces/ISalesModel';

interface SalesState {
  sales: ISalesModel[];
  addSale: (sale: ISalesModel) => void;
  addSaleFromProduct: (
    product: { codigo_producto: string; nombre: string; precio_unitario: number },
    quantity?: number,
    tipo_venta?: 'Directa' | 'Credito'
  ) => ISalesModel;
  clear: () => void;
}

export const useSalesStore = create<SalesState>((set) => ({
  sales: [],

  addSale: (sale: ISalesModel) => {
    set(state => ({ sales: [sale, ...state.sales] }));
  },

  addSaleFromProduct: (product, quantity = 1, tipo_venta = 'Directa') => {
    const total = product.precio_unitario * quantity;
    const codigo_venta = Date.now();

    const newSale: ISalesModel = {
      codigo_venta,
      id_cliente: 1,
      tipo_venta,
      fecha_venta: new Date(),
      total,
      estado: tipo_venta,
    };

    set(state => ({ sales: [newSale, ...state.sales] }));
    return newSale;
  },

  clear: () => set({ sales: [] }),
}));