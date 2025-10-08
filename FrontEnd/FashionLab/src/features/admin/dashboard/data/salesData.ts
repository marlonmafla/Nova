import { GraphicsData } from '@/features/admin/dashboard/interfaces/IGraphicsData';

export const sales: GraphicsData[] = [
  { name: 'Camisas', value: 10 },
  { name: 'Pantalones', value: 21 },
  { name: 'Chaquetas', value: 33 },
  { name: 'Busos', value: 9 },
];

export const weeklySales: GraphicsData[] = [
  { name: 'Semana 1', value: 40, month: 'Enero' },
  { name: 'Semana 2', value: 60, month: 'Enero' },
  { name: 'Semana 3', value: 50, month: 'Febrero' },
  { name: 'Semana 4', value: 80, month: 'Febrero' },
  { name: 'Semana 5', value: 30, month: 'Marzo' },
  { name: 'Semana 6', value: 90, month: 'Marzo' },
  { name: 'Semana 7', value: 75, month: 'Abril' },
  { name: 'Semana 8', value: 55, month: 'Mayo' },
  { name: 'Semana 9', value: 35, month: 'Junio' },
  { name: 'Semana 10', value: 85, month: 'Julio' },
  { name: 'Semana 11', value: 45, month: 'Agosto' },
  { name: 'Semana 12', value: 65, month: 'Septiembre' },
  { name: 'Semana 13', value: 70, month: 'Octubre' },
  { name: 'Semana 14', value: 95, month: 'Noviembre' },
  { name: 'Semana 15', value: 100, month: 'Diciembre' },
];

export const salesPercentages: GraphicsData[] = [
  { name: 'Electrónica', value: 45 },
  { name: 'Ropa', value: 35 },
  { name: 'Hogar', value: 20 },
];
