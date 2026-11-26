import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { CustomerLayout } from '@/components/layout/CustomerLayout';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProtectedAdminRoute } from '@/components/admin/ProtectedAdminRoute';

// Customer Pages
import { HomePage } from '@/pages/Home/HomePage';
import { ProductsPage } from '@/pages/Products/ProductsPage';
import { ProductDetailPage } from '@/pages/ProductDetail/ProductDetailPage';
import { CartPage } from '@/pages/Cart/CartPage';
import { CheckoutPage } from '@/pages/Checkout/CheckoutPage';
import { TrackingPage } from '@/pages/Tracking/TrackingPage';

// Admin Pages
import { AdminLoginPage } from '@/pages/Admin/AdminLoginPage';
import { AdminDashboardPage } from '@/pages/Admin/AdminDashboardPage';
import { AdminOrdersPage } from '@/pages/Admin/AdminOrdersPage';
import { AdminProductsPage } from '@/pages/Admin/AdminProductsPage';
import { AdminCategoriesPage } from '@/pages/Admin/AdminCategoriesPage';
import { AdminToppingsPage } from '@/pages/Admin/AdminToppingsPage';
import { AdminCustomersPage } from '@/pages/Admin/AdminCustomersPage';
import { AdminPromosPage } from '@/pages/Admin/AdminPromosPage';
import { AdminReportsPage } from '@/pages/Admin/AdminReportsPage';
import { AdminSettingsPage } from '@/pages/Admin/AdminSettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Customer Storefront Routes */}
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/tracking" element={<TrackingPage />} />
      </Route>

      {/* Admin Auth Route */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Admin Protected Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="toppings" element={<AdminToppingsPage />} />
        <Route path="customers" element={<AdminCustomersPage />} />
        <Route path="promos" element={<AdminPromosPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
