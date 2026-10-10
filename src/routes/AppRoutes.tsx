import React, { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { AppLayout } from '../features/layout/AppLayout';
import { useAuthStore } from '../stores/useAuthStore';

// Lazy-loaded page components for optimal bundle splitting
const LoginPage = lazy(() =>
  import('../features/auth/pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const DashboardOverviewPage = lazy(() =>
  import('../features/dashboard/pages/DashboardOverviewPage').then((m) => ({ default: m.DashboardOverviewPage }))
);
const MenusPage = lazy(() =>
  import('../features/menu/pages/MenusPage').then((m) => ({ default: m.MenusPage }))
);
const ProductsPage = lazy(() =>
  import('../features/products/pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const InventoryPage = lazy(() =>
  import('../features/inventory/pages/InventoryPage').then((m) => ({ default: m.InventoryPage }))
);
const OutletsPage = lazy(() =>
  import('../features/outlets/pages/OutletsPage').then((m) => ({ default: m.OutletsPage }))
);
const EmployeesPage = lazy(() =>
  import('../features/employees/pages/EmployeesPage').then((m) => ({ default: m.EmployeesPage }))
);
const UsersPage = lazy(() =>
  import('../features/users/pages/UsersPage').then((m) => ({ default: m.UsersPage }))
);
const ExpensesPage = lazy(() =>
  import('../features/expenses/pages/ExpensesPage').then((m) => ({ default: m.ExpensesPage }))
);
const StorePage = lazy(() =>
  import('../features/store/pages/StorePage').then((m) => ({ default: m.StorePage }))
);
const LiveOrdersPage = lazy(() =>
  import('../features/orders/pages/LiveOrdersPage').then((m) => ({ default: m.LiveOrdersPage }))
);
const ProcurementPage = lazy(() =>
  import('../features/procurement/pages/ProcurementPage').then((m) => ({ default: m.ProcurementPage }))
);
const FinancialReportsPage = lazy(() =>
  import('../features/reports/pages/FinancialReportsPage').then((m) => ({ default: m.FinancialReportsPage }))
);
const SettingsPage = lazy(() =>
  import('../features/settings/pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

// Fallback component during code-split chunk resolution
const PageLoadingFallback: React.FC = () => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      gap: 2,
    }}
  >
    <CircularProgress size={32} sx={{ color: '#DC2626' }} />
    <Typography sx={{ color: '#64748B', fontSize: '0.8125rem', fontWeight: 600 }}>
      Loading Tea Time ERP...
    </Typography>
  </Box>
);

// Protected Route Guard
const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export const AppRoutes: React.FC = () => {
  const { login, isAuthenticated } = useAuthStore();

  // Check saved session in local storage on initial mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('teatime_erp_auth');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.email) {
          login(parsed);
        }
      }
    } catch (e) {
      // ignore
    }
  }, [login]);

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <Routes>
        {/* Public Login Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Global Protected App Layout with Persistent AppBar & Sidebar */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardOverviewPage />} />
          <Route path="menus" element={<MenusPage />} />
          <Route path="menu" element={<MenusPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="outlets" element={<OutletsPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="user" element={<UsersPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="store" element={<StorePage />} />
          <Route path="orders" element={<LiveOrdersPage />} />
          <Route path="procurement" element={<ProcurementPage />} />
          <Route path="reports" element={<FinancialReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
};
