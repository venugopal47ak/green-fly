import { Suspense, lazy } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import AdminLayout from './layouts/AdminLayout';
import PageSkeleton from './components/common/PageSkeleton';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Admin Pages
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminOrdersPage = lazy(() => import('./pages/admin/AdminOrdersPage'));
const ManageProductsPage = lazy(() => import('./pages/admin/ManageProductsPage'));
const AddProductPage = lazy(() => import('./pages/admin/AddProductPage'));
const EditProductPage = lazy(() => import('./pages/admin/EditProductPage'));
const SuperAdminDashboardPage = lazy(() => import('./pages/admin/SuperAdminDashboardPage'));
const ManageAdminsPage = lazy(() => import('./pages/admin/ManageAdminsPage'));

// Protected Route component for admin routes
const ProtectedRoute = ({ children, allowedRoles }) => {
  const storedUser = localStorage.getItem('greenfly_user');
  const user = storedUser ? JSON.parse(storedUser) : null;
  const token = localStorage.getItem('greenfly_token');

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AdminIndexPage = () => {
  const storedUser = localStorage.getItem('greenfly_user');
  const user = storedUser ? JSON.parse(storedUser) : null;

  if (user?.role === 'superadmin') {
    return <Navigate to="/admin/super-admin" replace />;
  }

  return <AdminDashboardPage />;
};

const App = () => (
  <Suspense fallback={<PageSkeleton cards={6} />}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminIndexPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="products" element={<ManageProductsPage />} />
        <Route path="products/add" element={<AddProductPage />} />
        <Route path="products/edit/:id" element={<EditProductPage />} />
        
        {/* Super Admin Only Routes */}
        <Route 
          path="super-admin" 
          element={
            <ProtectedRoute allowedRoles={['superadmin']}>
              <SuperAdminDashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="manage-admins" 
          element={
            <ProtectedRoute allowedRoles={['superadmin']}>
              <ManageAdminsPage />
            </ProtectedRoute>
          } 
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

export default App;
