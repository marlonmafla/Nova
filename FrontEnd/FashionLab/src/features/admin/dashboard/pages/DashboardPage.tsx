import React, { useState } from 'react';
// Iconify
import { Icon } from '@iconify/react';
// Recharts
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
// Shared
import TitleSection from '@/shared/components/bases/TitleSection';
import GraphicsContentSection from '@/shared/components/bases/GraphicsContentSection';
import GraphicsNavSection from '@/shared/components/bases/GraphicsNavSection';
// Data
import { sales, weeklySales, salesPercentages } from '@/features/admin/dashboard/data/salesData';
import { products, categories, stock } from '@/features/admin/dashboard/data/productsData';
import {
  providers,
  purchasesPerYears,
  monthSales,
} from '@/features/admin/dashboard/data/purchasesData';

const COLORS = ['var(--color-300)', 'var(--color-400)', 'var(--color-600)', 'var(--color-700)'];
const months = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];
const DashboardPage: React.FC = () => {
  const [tab, setTab] = useState(1);
  const tabs = ['Ventas', 'Productos', 'Compras'];

  const [startMonth, setStartMonth] = useState(0);
  const [endMonth, setEndMonth] = useState(11);

  const filteredWeeklySales = weeklySales.filter(item => {
    const monthIndex = months.indexOf(item.month || '');
    return monthIndex >= startMonth && monthIndex <= endMonth;
  });

  const filteredMonthSales = monthSales.filter(item => {
    const monthIndex = months.indexOf(item.month || '');
    return monthIndex >= startMonth && monthIndex <= endMonth;
  });

  const renderTabContent = () => {
    switch (tab) {
      case 0:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            {/* Ventas por categoría de producto */}
            <div className="bg-[var(--negro-500)] rounded-xl shadow-md p-6 h-[300px]">
              <h3 className="text-white text-sm mb-4">Ventas por categoría de producto</h3>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={sales}>
                  <CartesianGrid />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#ffffff' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#ffffff' }} />
                  <Tooltip />
                  <Bar dataKey="value">
                    {sales.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Porcentaje de ventas por categorías */}
            <div className="bg-[var(--negro-500)] rounded-xl shadow-md p-6 h-[300px]">
              <h3 className="text-white text-sm mb-4">Porcentaje de ventas por categorías</h3>
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie
                    data={salesPercentages}
                    cx="50%"
                    cy="50%"
                    outerRadius="60%"
                    dataKey="value"
                    labelLine={false}
                    label={({ value, x, y }) => (
                      <text
                        x={x}
                        y={y}
                        fill="#ffffff"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={11}
                      >
                        {value}%
                      </text>
                    )}
                  >
                    {salesPercentages.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend
                    wrapperStyle={{ fontSize: '11px' }}
                    formatter={value => <span style={{ color: 'white' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Cantidad de ventas semanales */}
            <div className="bg-[var(--negro-500)] col-span-1 md:col-span-2 rounded-xl shadow-md p-6 h-[340px]">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4">
                <h3 className="text-white text-sm">Cantidad de ventas semanales</h3>
                <div className="flex gap-3 mt-2 md:mt-0">
                  <select
                    className="bg-gray-700 text-white text-sm rounded px-3 py-1"
                    value={startMonth}
                    onChange={e => setStartMonth(Number(e.target.value))}
                  >
                    {months.map((month, index) => (
                      <option key={index} value={index}>
                        {month}
                      </option>
                    ))}
                  </select>
                  <span className="text-white text-sm">a</span>
                  <select
                    className="bg-gray-700 text-white text-sm rounded px-3 py-1"
                    value={endMonth}
                    onChange={e => setEndMonth(Number(e.target.value))}
                  >
                    {months.map((month, index) => (
                      <option key={index} value={index}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={filteredWeeklySales}>
                  <CartesianGrid />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#ffffff' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#ffffff' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#c59b2d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 1:
        return (
          <>
            <div className="flex items-center justify-between">
              <h3 className="text-[var(--gradient-letter)] text-base font-semibold">
                Productos Devueltos
              </h3>
            </div>

            <div className="grid grid-cols-4 gap-4 auto-rows-auto">
              {/* Productos devueltos */}
              <div className="bg-[var(--negro-500)] h-20 rounded-xl px-5 flex items-center gap-4 overflow-hidden">
                <Icon icon="mdi:tshirt-crew" className="text-yellow-500 text-xl" />
                <div className="leading-none">
                  <p className="text-sm text-white">Camisa</p>
                  <p className="text-sm font-semibold text-yellow-500">10</p>
                </div>
              </div>

              <div className="bg-[var(--negro-500)] h-20 rounded-xl px-5 flex items-center gap-4 overflow-hidden">
                <Icon icon="mdi:tshirt-v" className="text-yellow-500 text-xl" />
                <div className="leading-none">
                  <p className="text-sm text-white">Camiseta</p>
                  <p className="text-sm font-semibold text-yellow-500">7</p>
                </div>
              </div>

              <div className="bg-[var(--negro-500)] h-20 rounded-xl px-5 flex items-center gap-4 overflow-hidden">
                <Icon icon="mdi:hanger" className="text-yellow-500 text-xl" />
                <div className="leading-none">
                  <p className="text-sm text-white">Pantalón</p>
                  <p className="text-sm font-semibold text-yellow-500">4</p>
                </div>
              </div>

              <div className="bg-[var(--negro-500)] h-18 rounded-xl px-4 flex items-center gap-3 overflow-hidden">
                <Icon icon="mdi:shoe-formal" className="text-yellow-500 text-xl" />
                <div className="leading-none">
                  <p className="text-sm text-white">Zapatos</p>
                  <p className="text-sm font-semibold text-yellow-500">2</p>
                </div>
              </div>

              {/* Productos más vendidos */}
              <div className="col-span-2 bg-[var(--negro-500)] p-4 rounded-sm">
                <h3 className="text-white text-sm mb-2">Productos más vendidos</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <PieChart>
                    <Pie
                      data={products}
                      cx="50%"
                      cy="50%"
                      outerRadius="60%"
                      dataKey="value"
                      labelLine={false}
                      label={({ value, x, y }) => (
                        <text
                          x={x}
                          y={y}
                          fill="#ffffff"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={11}
                        >
                          {value}
                        </text>
                      )}
                    >
                      {products.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend
                      wrapperStyle={{ fontSize: '10px' }}
                      formatter={value => <span style={{ color: 'white' }}>{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Stock por categoría */}
              <div className="col-span-2 col-start-3 bg-[var(--negro-500)] p-4 rounded-sm">
                <h3 className="text-white text-sm mb-2">Stock de Categoría de Producto</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={stock}>
                    <CartesianGrid />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#ffffff' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#ffffff' }} />
                    <Tooltip />
                    <Bar dataKey="value">
                      {stock.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Distribución de inventario */}
              <div className="col-span-4 bg-[var(--negro-500)] p-4 rounded-sm h-68">
                <h3 className="text-white text-sm mb-2">Distribución de inventario (Categorías)</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <LineChart data={categories}>
                    <CartesianGrid />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#ffffff' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#ffffff' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#c59b2d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            {/* Gasto acumulado mensual */}
            <div className="bg-[var(--negro-500)] col-span-1 md:col-span-2 rounded-xl shadow-md p-4 h-[320px]">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-2">
                <h3 className="text-white text-sm">Gasto acumulado mensual</h3>
                <div className="flex gap-2 mt-2 md:mt-0">
                  <select
                    className="bg-gray-700 text-white text-sm rounded px-2 py-1"
                    value={startMonth}
                    onChange={e => setStartMonth(Number(e.target.value))}
                  >
                    {months.map((month, index) => (
                      <option key={index} value={index}>
                        {month}
                      </option>
                    ))}
                  </select>
                  <span className="text-white text-sm">a</span>
                  <select
                    className="bg-gray-700 text-white text-sm rounded px-2 py-1"
                    value={endMonth}
                    onChange={e => setEndMonth(Number(e.target.value))}
                  >
                    {months.map((month, index) => (
                      <option key={index} value={index}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={filteredMonthSales}>
                  <CartesianGrid />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#ffffff' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#ffffff' }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#facc15"
                    fill="#facc15"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Top 5 proveedores por compras */}
            <div className="bg-[var(--negro-500)] rounded-xl shadow-md p-4 h-[280px]">
              <h3 className="text-white text-sm mb-2">Top 5 proveedores por compras</h3>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart layout="vertical" data={providers}>
                  <CartesianGrid />
                  <XAxis type="number" tick={{ fill: '#ffffff', fontSize: 12 }} />
                  <YAxis type="category" dataKey="name" tick={{ fill: '#ffffff', fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#facc15" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Comparativa anual de compras */}
            <div className="bg-[var(--negro-500)] rounded-xl shadow-md p-4 h-[280px]">
              <h3 className="text-white text-sm mb-2">Comparativa de compras 2024 vs 2025</h3>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={purchasesPerYears}>
                  <CartesianGrid />
                  <XAxis dataKey="month" tick={{ fill: '#ffffff', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#ffffff', fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="2024" stroke="#3b82f6" />
                  <Line type="monotone" dataKey="2025" stroke="#facc15" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      default:
        return 'No se han encontrado gráficas aún';
    }
  };

  return (
    <>
      <TitleSection>
        <h2 className="text-gradient">Dashboard</h2>
      </TitleSection>

      <GraphicsNavSection>
        {tabs.map((label, i) => (
          <button
            key={label}
            onClick={() => setTab(i)}
            className={`px-4 py-1 rounded-full text-sm ${
              tab === i
                ? 'bg-yellow-500 text-black font-bold'
                : 'bg-gray-600 text-white hover:bg-gray-500'
            }`}
          >
            {label}
          </button>
        ))}
      </GraphicsNavSection>

      <GraphicsContentSection>
        <div className="w-full h-[600px] overflow-hidden space-y-6">{renderTabContent()}</div>
      </GraphicsContentSection>
    </>
  );
};

export default DashboardPage;
