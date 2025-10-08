// Users
import { IGetUsersDTO } from '@/features/admin/users/interfaces/DTOs/IGetUsersDTO';
import { IUsersModel } from '@/features/admin/users/models/IUsersModel';
import { ISendUserDTO } from '../DTOs/ISendUsersDTO';

export interface IUsersStore {
  usersList: IGetUsersDTO[];
  user: IUsersModel | null;
  isLoadingUsers: boolean;
  errorMessageUsers: string | null;

  getUsers: () => Promise<void>;
  getUserById: (userId: number) => Promise<void>;
  addUser: (user: ISendUserDTO) => Promise<void>;
  modifyUser: (userId: number, user: ISendUserDTO) => Promise<void>;
  deleteUser: (userId: number) => Promise<void>;
  changeStateUser: (userId: number, state: boolean) => Promise<void>;
  clearUser: () => void;
  clearError: () => void;
}
