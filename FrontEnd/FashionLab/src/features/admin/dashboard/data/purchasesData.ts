import { GraphicsData } from '../interfaces/IGraphicsData';
import { PurchasesComparisonData } from '../interfaces/IPurchasesComparisonData';

export const providers: GraphicsData[] = [
  { name: 'Textiles S.A.', value: 120 },
  { name: 'Moda Express', value: 95 },
  { name: 'Ropa Norte', value: 82 },
  { name: 'Distribuidora Sur', value: 70 },
  { name: 'Almacenes Fénix', value: 65 },
];

export const purchasesPerYears: PurchasesComparisonData[] = [
  { month: 'Enero', '2024': 400, '2025': 480 },
  { month: 'Febrero', '2024': 320, '2025': 360 },
  { month: 'Marzo', '2024': 500, '2025': 520 },
  { month: 'Abril', '2024': 420, '2025': 430 },
  { month: 'Mayo', '2024': 380, '2025': 470 },
];

export const monthSales: GraphicsData[] = [
  { name: 'Mes 1', value: 450000, month: 'Enero' },
  { name: 'Mes 2', value: 500000, month: 'Febrero' },
  { name: 'Mes 3', value: 305000, month: 'Marzo' },
  { name: 'Mes 4', value: 750000, month: 'Abril' },
  { name: 'Mes 5', value: 550000, month: 'Mayo' },
  { name: 'Mes 6', value: 350000, month: 'Junio' },
  { name: 'Mes 7', value: 850000, month: 'Julio' },
  { name: 'Mes 8', value: 450000, month: 'Agosto' },
  { name: 'Mes 9', value: 650000, month: 'Septiembre' },
  { name: 'Mes 10', value: 709000, month: 'Octubre' },
  { name: 'Mes 11', value: 951000, month: 'Noviembre' },
  { name: 'Mes 12', value: 1000000, month: 'Diciembre' },
];
