import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product, Size, Color } from "../services/api/types";

export interface CartItem {
  product: Product;
  size: Size;
  color: Color;
  quantity: number;
  precio_unitario: number;
}

export interface Coupon {
  codigo: string;
  tipo: 'porcentaje' | 'monto_fijo';
  valor: number;
  descripcion: string;
  activo: boolean;
  fecha_vencimiento?: string;
  monto_minimo?: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  totalPrice: number;
  coupon: Coupon | null;
  discount: number;
  finalPrice: number;
}

interface CartActions {
  addItem: (product: Product, size: Size, color: Color, quantity?: number) => void;
  removeItem: (productId: string, sizeId: string, colorId: string) => void;
  updateQuantity: (productId: string, sizeId: string, colorId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  applyCoupon: (couponCode: string) => Promise<boolean>;
  removeCoupon: () => void;
  getFinalPrice: () => number;
  getDiscount: () => number;
  validateStock: () => Promise<{ isValid: boolean; errors: string[] }>;
}

type CartStore = CartState & CartActions;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      totalItems: 0,
      totalPrice: 0,
      coupon: null,
      discount: 0,
      finalPrice: 0,

      addItem: (product, size, color, quantity = 1) => {
        const items = get().items;
        const existingItemIndex = items.findIndex(
          (item) =>
            item.product.codigo_producto === product.codigo_producto &&
            item.size.codigo_talla === size.codigo_talla &&
            item.color.codigo_color === color.codigo_color
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ items: updatedItems });
        } else {
          const newItem: CartItem = {
            product,
            size,
            color,
            quantity,
            precio_unitario: product.precio_unitario,
          };
          set({ items: [...items, newItem] });
        }

        // Actualizar totales
        const newState = get();
        set({
          totalItems: newState.getTotalItems(),
          totalPrice: newState.getTotalPrice(),
          finalPrice: newState.getFinalPrice(),
        });
      },

      removeItem: (productId, sizeId, colorId) => {
        const items = get().items.filter(
          (item) =>
            !(
              item.product.codigo_producto === productId &&
              item.size.codigo_talla === sizeId &&
              item.color.codigo_color === colorId
            )
        );
        set({ items });

        // Actualizar totales
        const newState = get();
        set({
          totalItems: newState.getTotalItems(),
          totalPrice: newState.getTotalPrice(),
          finalPrice: newState.getFinalPrice(),
        });
      },

      updateQuantity: (productId, sizeId, colorId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, sizeId, colorId);
          return;
        }

        const items = get().items.map((item) =>
          item.product.codigo_producto === productId &&
          item.size.codigo_talla === sizeId &&
          item.color.codigo_color === colorId
            ? { ...item, quantity }
            : item
        );
        set({ items });

        // Actualizar totales
        const newState = get();
        set({
          totalItems: newState.getTotalItems(),
          totalPrice: newState.getTotalPrice(),
          finalPrice: newState.getFinalPrice(),
        });
      },

      clearCart: () => {
        set({ items: [], totalItems: 0, totalPrice: 0, coupon: null, discount: 0, finalPrice: 0 });
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          return total + item.precio_unitario * item.quantity;
        }, 0);
      },

      // Cupones de descuento predefinidos para demo
      applyCoupon: async (couponCode: string): Promise<boolean> => {
        const validCoupons: Coupon[] = [
          {
            codigo: 'DESCUENTO10',
            tipo: 'porcentaje',
            valor: 10,
            descripcion: '10% de descuento',
            activo: true,
            monto_minimo: 50000
          },
          {
            codigo: 'DESCUENTO20',
            tipo: 'porcentaje',
            valor: 20,
            descripcion: '20% de descuento',
            activo: true,
            monto_minimo: 100000
          },
          {
            codigo: 'FIJO5000',
            tipo: 'monto_fijo',
            valor: 5000,
            descripcion: '$5.000 de descuento',
            activo: true,
            monto_minimo: 30000
          },
          {
            codigo: 'BIENVENIDO',
            tipo: 'porcentaje',
            valor: 15,
            descripcion: '15% descuento de bienvenida',
            activo: true,
            monto_minimo: 25000
          }
        ];

        const coupon = validCoupons.find(c => c.codigo.toLowerCase() === couponCode.toLowerCase() && c.activo);
        
        if (!coupon) {
          return false;
        }

        const totalPrice = get().getTotalPrice();
        
        // Verificar monto mínimo
        if (coupon.monto_minimo && totalPrice < coupon.monto_minimo) {
          return false;
        }

        let discount = 0;
        if (coupon.tipo === 'porcentaje') {
          discount = (totalPrice * coupon.valor) / 100;
        } else {
          discount = coupon.valor;
        }

        // No permitir que el descuento sea mayor al total
        discount = Math.min(discount, totalPrice);

        set({ 
          coupon, 
          discount,
          finalPrice: totalPrice - discount
        });

        return true;
      },

      removeCoupon: () => {
        const totalPrice = get().getTotalPrice();
        set({ 
          coupon: null, 
          discount: 0,
          finalPrice: totalPrice
        });
      },

      getFinalPrice: () => {
        const totalPrice = get().getTotalPrice();
        const discount = get().discount;
        return totalPrice - discount;
      },

      getDiscount: () => {
        return get().discount;
      },

      validateStock: async (): Promise<{ isValid: boolean; errors: string[] }> => {
        const items = get().items;
        const errors: string[] = [];
        
        // Simulación de validación de stock
        // En una implementación real, esto haría una llamada a la API
        for (const item of items) {
          // Simulamos que algunos productos tienen stock limitado
          const mockStock = Math.floor(Math.random() * 20) + 1; // Stock aleatorio entre 1-20
          
          if (item.quantity > mockStock) {
            errors.push(
              `${item.product.nombre} (${item.size.nombre} - ${item.color.nombre}): Stock insuficiente. Disponible: ${mockStock}, Solicitado: ${item.quantity}`
            );
          }
        }
        
        return {
          isValid: errors.length === 0,
          errors
        };
      },
    }),
    {
      name: "cart-storage",
      version: 1,
      migrate: (persistedState: any, version: number) => {
        // Si no hay versión o es versión 0, migrar al formato actual
        if (version === 0 || !persistedState) {
          return {
            items: [],
            coupon: null,
            discount: 0,
            finalPrice: 0,
            totalItems: 0,
            totalPrice: 0,
          };
        }
        return persistedState;
      },
      partialize: (state) => ({
        items: state.items,
        coupon: state.coupon,
        discount: state.discount,
        finalPrice: state.finalPrice,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice,
      }),
    }
  )
);