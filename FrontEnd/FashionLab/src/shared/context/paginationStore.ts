// Zustand
import { create } from 'zustand';
// Shared
import { IPaginationStore } from '@/shared/interfaces/context/IPaginationStore';
import { IPagination } from '@/shared/interfaces/DTOs/IPagination';

export const paginationStore = create<IPaginationStore>(set => ({
  // TanStack Table usa pageIndex basado en 0
  pagination: { pageIndex: 0, pageSize: 10 },

  setPagination: async (pagination: IPagination) => {
    set({ pagination: pagination });
  },
}));
