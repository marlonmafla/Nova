import { IPagination } from '@/shared/interfaces/DTOs/IPagination';

export interface IPaginationStore {
  pagination: IPagination;
  setPagination: (pagination: IPagination) => void;
}
