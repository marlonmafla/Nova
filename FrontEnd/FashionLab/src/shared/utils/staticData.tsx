// Lista con las opciones del sidebar
export const sideBarList = [
  {
    title: 'Dashboard',
    items: [
      {
        name: 'Dashboard',
        icon: 'fluent-mdl2:b-i-dashboard',
        to: '/admin',
      },
    ],
  },
  {
    title: 'Gestión de Productos',
    items: [
      {
        name: 'Categorías',
        icon: 'tabler:category-filled',
        to: '/admin/categories',
      },
      {
        name: 'Productos',
        icon: 'tabler:packages',
        to: '/admin/products',
      },
      {
        name: 'Tallas',
        icon: 'material-symbols:highlighter-size-1-sharp',
        to: '/admin/sizes',
      },
      {
        name: 'Colores',
        icon: 'tabler:color-filter',
        to: '/admin/colors',
      },
      {
        name: 'Marcas',
        icon: 'ic:round-sell',
        to: '/admin/brands',
      },
    ],
  },
  {
    title: 'Administración',
    items: [
      {
        name: 'Usuarios',
        icon: 'flowbite:users-solid',
        to: '/admin/users',
      },
      {
        name: 'Ventas',
        icon: 'gridicons:cart',
        to: '/admin/sales',
      },
    ],
  },
];
