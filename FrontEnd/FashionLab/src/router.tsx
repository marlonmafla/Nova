// React-Router-Dom
import { Route, Routes } from 'react-router-dom';
// Layouts
import AdminLayout from '@/layouts/AdminLayout';
import ClientLayout from '@/layouts/ClientLayout';
// Pages Admin
import ProvidersPage from '@/features/admin/providers/pages/ProvidersPage';
import UsersPage from '@/features/admin/users/pages/UsersPage';
import RolesPage from '@/features/admin/roles/pages/RolesPage';
// Access
import LoginPage from '@/features/admin/auth/pages/LoginPage';
// Register
import RegisterPage from '@/features/admin/auth/pages/RegisterPage';
// Forgot Password
import ForgotPasswordPage from './features/admin/auth/pages/ForgotPasswordPage';
// Reset Password
import ResetPasswordPage from './features/admin/auth/pages/ResetPasswordPage';
// Verify Code
import VerifyCodePage from './features/admin/auth/pages/VerifyCodePage';
// Product Detail
import ProductDetail from '@/features/client/products/ProductDetail';
// Orders
import OrdersPage from '@/features/admin/orders/pages/OrdersPage';
import AddOrderFormPage from './features/admin/orders/pages/AddOrderPage';
// Clients
import ClientsPage from '@/features/admin/clients/pages/ClientsPage';
import DashboardPage from '@/features/admin/dashboard/pages/DashboardPage';
import PurchasesPage from '@/features/admin/purchases/pages/PurchasesPage';
import AddPurchasePage from '@/features/admin/purchases/pages/AddPurchasePage';

//category
import CategoryPage from '@/features/admin/category/pages/CategoryPage';
// Modern Management Pages
// import CategoriesPageModern from './features/admin/category/pages/CategoriesPageModern';
// Payments
import PaymentsPage from '@/features/admin/payments/pages/PaymentsPage';
import RefundsPage from '@/features/admin/refunds/pages/RefundsPage';
import CreditsPage from '@/features/admin/credits/pages/CreditsPage';
// Sales
import SalesPage from '@/features/admin/sales/pages/SalesPage';
// Shared
import Landing from '@/features/client/landing/pages/Landing';
import CartPage from '@/features/client/cart/pages/CartPage';
import { SalesPage as ClientSalesPage } from '@/features/client/sales';
import ColorsPage from './features/admin/colors/pages/ColorsPage';
import ColorsPageModernEnhanced from './features/admin/colors/pages/ColorsPageModern.enhanced';
import SizesPage from './features/admin/sizes/pages/SizesPage';
import SizesPageModern from './features/admin/sizes/pages/SizesPageModern';
import BrandsPage from './features/admin/brands/pages/BrandsPage';
import BrandsPageModernEnhanced from './features/admin/brands/pages/BrandsPageModern.enhanced';
import ProductsPage from './features/admin/products/pages/ProductsPage';
import ProductsPageModern from './features/admin/products/pages/ProductsPageModern';
// New Dashboard
import AdminDashboard from '@/components/Dashboard/AdminDashboard';

const Router = () => {
  const getUserData = () => {
    const userData = localStorage.getItem('nova_user');
    return userData ? JSON.parse(userData) : null;
  };

  return (
    <Routes>
      {/* Rutas de autenticación */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgotpassword" element={<ForgotPasswordPage />} />
      <Route path="/resetpassword" element={<ResetPasswordPage />} />
      <Route path="/verifycode" element={<VerifyCodePage />} />

      {/* Rutas administrativas */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard user={getUserData()} />} />
        <Route path="dashboard" element={<AdminDashboard user={getUserData()} />} />
        <Route path="roles" element={<RolesPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="providers" element={<ProvidersPage />} />
        <Route path="purchases" element={<PurchasesPage />} />
        <Route path="purchases/addpurchase" element={<AddPurchasePage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/AddOrder" element={<AddOrderFormPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="credits" element={<CreditsPage />} />
        <Route path="sales" element={<SalesPage />} />
        <Route path="refunds" element={<RefundsPage />} />
        <Route path="productscategory" element={<CategoryPage />} />
        <Route path="categories" element={<CategoryPage />} />
        <Route path="colors" element={<ColorsPageModernEnhanced/>} />
        <Route path="sizes" element={<SizesPage/>} />
        <Route path="brands" element={<BrandsPageModernEnhanced />} />
        <Route path="products" element={<ProductsPageModern />} />
      </Route>
      
      {/* Rutas públicas */}
      <Route path="/" element={<ClientLayout />}>
        <Route index element={<Landing />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="sales" element={<ClientSalesPage />} />
      </Route>
    </Routes>
  );
};

export default Router;

