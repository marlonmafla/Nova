import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  productsApi,
  categoriesApi,
  brandsApi,
  sizesApi,
  colorsApi,
  productSizeColorsApi,
  usersApi,
  rolesApi,
  authApi,
  Product,
  ProductDTO,
  Category,
  CategoryDTO,
  Brand,
  BrandDTO,
  Size,
  SizeDTO,
  Color,
  ColorDTO,
  ProductSizeColor,
  ProductSizeColorDTO,
  User,
  UserDTO,
  Role,
  RoleDTO,
  LoginRequest,
  ProductFilters,
  PaginationParams,
} from '../services/api';

// Hook genérico para mutaciones
const useMutationWithToast = <TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<{ data: TData }>,
  options?: {
    onSuccess?: (data: TData) => void;
    onError?: (error: any) => void;
    successMessage?: string;
    errorMessage?: string;
  }
) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn,
    onSuccess: (response) => {
      if (options?.successMessage) {
        toast.success(options.successMessage);
      }
      options?.onSuccess?.(response.data);
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = options?.errorMessage || error.response?.data?.message || 'Error en la operación';
      toast.error(message);
      options?.onError?.(error);
    },
  });
};

// Hooks para Productos
export const useProducts = (filters?: ProductFilters & PaginationParams) => {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      console.log('🔄 useProducts - Making API call with filters:', filters);
      const response = await productsApi.getAll(filters);
      console.log('📡 useProducts - API response:', response);
      return response;
    },
    select: (response) => {
      console.log('🔍 useProducts - Processing response in select:', response);
      // The backend returns the products array directly, not wrapped in a data object
      const products = response.data || [];
      console.log('✅ useProducts - Final products:', products);
      return products;
    },
    staleTime: 10 * 60 * 1000, // 10 minutos - aumentado para mejor cache
    cacheTime: 15 * 60 * 1000, // 15 minutos en cache
    refetchOnWindowFocus: false, // No refetch al cambiar de ventana
    refetchOnMount: false, // No refetch al montar si hay datos en cache
    onError: (error) => {
      console.error('❌ useProducts - Error:', error);
    },
    onSuccess: (data) => {
      console.log('✅ useProducts - Success with data:', data);
    }
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id),
    select: (response) => response.data,
    enabled: !!id,
  });
};

export const useFeaturedProducts = (limit: number = 6) => {
  return useQuery({
    queryKey: ['products', 'featured', limit],
    queryFn: () => productsApi.getFeatured(limit),
    select: (data) => data.data?.slice(0, limit) || [],
  });
};

export const useCreateProduct = () => {
  return useMutationWithToast(
    (data: ProductDTO) => productsApi.create(data),
    {
      successMessage: 'Producto creado exitosamente',
      errorMessage: 'Error al crear el producto',
    }
  );
};

export const useUpdateProduct = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: ProductDTO }) => productsApi.update(id, data),
    {
      successMessage: 'Producto actualizado exitosamente',
      errorMessage: 'Error al actualizar el producto',
    }
  );
};

export const useDeleteProduct = () => {
  return useMutationWithToast(
    (id: string) => productsApi.delete(id),
    {
      successMessage: 'Producto eliminado exitosamente',
      errorMessage: 'Error al eliminar el producto',
    }
  );
};

// Hooks para Categorías
export const useCategories = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['categories', params],
    queryFn: () => categoriesApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateCategory = () => {
  return useMutationWithToast(
    (data: CategoryDTO) => categoriesApi.create(data),
    {
      successMessage: 'Categoría creada exitosamente',
      errorMessage: 'Error al crear la categoría',
    }
  );
};

export const useUpdateCategory = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: CategoryDTO }) => categoriesApi.update(id, data),
    {
      successMessage: 'Categoría actualizada exitosamente',
      errorMessage: 'Error al actualizar la categoría',
    }
  );
};

export const useDeleteCategory = () => {
  return useMutationWithToast(
    (id: string) => categoriesApi.delete(id),
    {
      successMessage: 'Categoría eliminada exitosamente',
      errorMessage: 'Error al eliminar la categoría',
    }
  );
};

// Hooks para Marcas
export const useBrands = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['brands', params],
    queryFn: () => brandsApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateBrand = () => {
  return useMutationWithToast(
    (data: BrandDTO) => brandsApi.create(data),
    {
      successMessage: 'Marca creada exitosamente',
      errorMessage: 'Error al crear la marca',
    }
  );
};

export const useUpdateBrand = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: BrandDTO }) => brandsApi.update(id, data),
    {
      successMessage: 'Marca actualizada exitosamente',
      errorMessage: 'Error al actualizar la marca',
    }
  );
};

export const useDeleteBrand = () => {
  return useMutationWithToast(
    (id: string) => brandsApi.delete(id),
    {
      successMessage: 'Marca eliminada exitosamente',
      errorMessage: 'Error al eliminar la marca',
    }
  );
};

// Hooks para Tallas
export const useSizes = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['sizes', params],
    queryFn: () => sizesApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateSize = () => {
  return useMutationWithToast(
    (data: SizeDTO) => sizesApi.create(data),
    {
      successMessage: 'Talla creada exitosamente',
      errorMessage: 'Error al crear la talla',
    }
  );
};

export const useUpdateSize = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: SizeDTO }) => sizesApi.update(id, data),
    {
      successMessage: 'Talla actualizada exitosamente',
      errorMessage: 'Error al actualizar la talla',
    }
  );
};

export const useDeleteSize = () => {
  return useMutationWithToast(
    (id: string) => sizesApi.delete(id),
    {
      successMessage: 'Talla eliminada exitosamente',
      errorMessage: 'Error al eliminar la talla',
    }
  );
};

// Hooks para Colores
export const useColors = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['colors', params],
    queryFn: () => colorsApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateColor = () => {
  return useMutationWithToast(
    (data: ColorDTO) => colorsApi.create(data),
    {
      successMessage: 'Color creado exitosamente',
      errorMessage: 'Error al crear el color',
    }
  );
};

export const useUpdateColor = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: ColorDTO }) => colorsApi.update(id, data),
    {
      successMessage: 'Color actualizado exitosamente',
      errorMessage: 'Error al actualizar el color',
    }
  );
};

export const useDeleteColor = () => {
  return useMutationWithToast(
    (id: string) => colorsApi.delete(id),
    {
      successMessage: 'Color eliminado exitosamente',
      errorMessage: 'Error al eliminar el color',
    }
  );
};

// Hooks para ProductSizeColors
export const useProductSizeColors = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['productSizeColors', params],
    queryFn: () => productSizeColorsApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateProductSizeColor = () => {
  return useMutationWithToast(
    (data: ProductSizeColorDTO) => productSizeColorsApi.create(data),
    {
      successMessage: 'Variante de producto creada exitosamente',
      errorMessage: 'Error al crear la variante de producto',
    }
  );
};

export const useUpdateProductSizeColor = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: ProductSizeColorDTO }) => productSizeColorsApi.update(id, data),
    {
      successMessage: 'Variante de producto actualizada exitosamente',
      errorMessage: 'Error al actualizar la variante de producto',
    }
  );
};

export const useDeleteProductSizeColor = () => {
  return useMutationWithToast(
    (id: string) => productSizeColorsApi.delete(id),
    {
      successMessage: 'Variante de producto eliminada exitosamente',
      errorMessage: 'Error al eliminar la variante de producto',
    }
  );
};

// Hooks para Usuarios
export const useUsers = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => usersApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateUser = () => {
  return useMutationWithToast(
    (data: UserDTO) => usersApi.create(data),
    {
      successMessage: 'Usuario creado exitosamente',
      errorMessage: 'Error al crear el usuario',
    }
  );
};

export const useUpdateUser = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: UserDTO }) => usersApi.update(id, data),
    {
      successMessage: 'Usuario actualizado exitosamente',
      errorMessage: 'Error al actualizar el usuario',
    }
  );
};

export const useDeleteUser = () => {
  return useMutationWithToast(
    (id: string) => usersApi.delete(id),
    {
      successMessage: 'Usuario eliminado exitosamente',
      errorMessage: 'Error al eliminar el usuario',
    }
  );
};

// Hooks para Roles
export const useRoles = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['roles', params],
    queryFn: () => rolesApi.getAll(params),
    select: (response) => response.data,
  });
};

export const useCreateRole = () => {
  return useMutationWithToast(
    (data: RoleDTO) => rolesApi.create(data),
    {
      successMessage: 'Rol creado exitosamente',
      errorMessage: 'Error al crear el rol',
    }
  );
};

export const useUpdateRole = () => {
  return useMutationWithToast(
    ({ id, data }: { id: string; data: RoleDTO }) => rolesApi.update(id, data),
    {
      successMessage: 'Rol actualizado exitosamente',
      errorMessage: 'Error al actualizar el rol',
    }
  );
};

export const useDeleteRole = () => {
  return useMutationWithToast(
    (id: string) => rolesApi.delete(id),
    {
      successMessage: 'Rol eliminado exitosamente',
      errorMessage: 'Error al eliminar el rol',
    }
  );
};

// Hooks para Autenticación
export const useLogin = () => {
  return useMutationWithToast(
    (credentials: LoginRequest) => authApi.login(credentials),
    {
      successMessage: 'Inicio de sesión exitoso',
      errorMessage: 'Error al iniciar sesión',
    }
  );
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authApi.getCurrentUser(),
    select: (response) => response.data,
    retry: false,
  });
};