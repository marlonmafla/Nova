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

const loadInitialSales = (): ISalesModel[] => {
  try {
    const raw = localStorage.getItem('salesStore');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const useSalesStore = create<SalesState>((set) => ({
  sales: loadInitialSales(),

  addSale: (sale: ISalesModel) => {
    set(state => {
      const next = [sale, ...state.sales];
      try { localStorage.setItem('salesStore', JSON.stringify(next)); } catch {}
      return { sales: next };
    });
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
      estado: tipo_venta === 'Directa' ? 'Realizado' : 'Credito',
    };

    set(state => {
      const next = [newSale, ...state.sales];
      try { localStorage.setItem('salesStore', JSON.stringify(next)); } catch {}
      return { sales: next };
    });
    return newSale;
  },

  clear: () => set(() => {
    try { localStorage.removeItem('salesStore'); } catch {}
    return { sales: [] };
  }),
}));