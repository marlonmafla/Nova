// Zustand
import { create } from 'zustand';
// Users
import { IGetUsersDTO } from '@/features/admin/users/interfaces/DTOs/IGetUsersDTO';
import { IUsersModel } from '@/features/admin/users/models/IUsersModel';
import { ISendUserDTO } from '../interfaces/DTOs/ISendUsersDTO';
import { IUsersStore } from '@/features/admin/users/interfaces/context/IUsersStore';
// Shared
import { getDataService } from '@/shared/services/getDataService';
import { sendDataService } from '@/shared/services/sendDataService';
import { modifyDataService } from '@/shared/services/modifyDataService';
import { deleteDataService } from '@/shared/services/deleteDataService';
import { paginationStore } from '@/shared/context/paginationStore';

const baseUrl: string = 'http://127.0.0.1:5000/api/v1/users';

const pagination = paginationStore.getState().pagination;

export const usersStore = create<IUsersStore>(set => ({
  usersList: [],
  user: null,
  isLoadingUsers: false,
  errorMessageUsers: null,

  getUsers: async () => {
    set({ isLoadingUsers: true });

    try {
      const data = await getDataService<IGetUsersDTO[]>(
        `${baseUrl}/GetAllUsers?page_index=${pagination.pageIndex == 0 ? 1 : pagination.pageIndex}&page_size=${pagination.pageSize == 0 ? 5 : pagination.pageSize}`
      );

      set({ usersList: data });
    } catch (error: any) {
      set({ errorMessageUsers: error.message });
    } finally {
      set({ isLoadingUsers: false });
    }
  },
  getUserById: async (userId: number) => {
    try {
      const data = await getDataService<IUsersModel>(`${baseUrl}/GetUserById/${userId}`);

      set({ user: data });
    } catch (error: any) {
      set({ errorMessageUsers: error.message });
    }
  },
  addUser: async (user: ISendUserDTO) => {
    try {
      await sendDataService<IUsersModel>(`${baseUrl}/AddUser`, user);
    } catch (error: any) {
      set({ errorMessageUsers: error.message });
    } finally {
      await usersStore.getState().getUsers();
    }
  },
  modifyUser: async (userId: number, user: ISendUserDTO) => {
    try {
      await modifyDataService<IUsersModel>(`${baseUrl}/ModifyUser/${userId}`, 'PUT', user);
    } catch (error: any) {
      set({ errorMessageUsers: error.message });
    } finally {
      await usersStore.getState().getUsers();
    }
  },
  deleteUser: async (userId: number) => {
    try {
      await deleteDataService<IUsersModel>(`${baseUrl}/DeleteUser/${userId}`);

      set(state => ({
        usersList: state.usersList.filter(user => user.id_usuario != userId),
      }));
    } catch (error: any) {
      set({ errorMessageUsers: error.message });
    } finally {
      await usersStore.getState().getUsers();
    }
  },
  changeStateUser: async (userId: number, state: boolean) => {
    try {
      await modifyDataService<IUsersModel>(`${baseUrl}/ChangeStateUser/${userId}`, 'PATCH', state);
    } catch (error: any) {
      set({ errorMessageUsers: error.message });
    } finally {
      await usersStore.getState().getUsers();
    }
  },
  clearUser: async () => set({ user: null }),
  clearError: async () => set({ errorMessageUsers: null }),
}));
