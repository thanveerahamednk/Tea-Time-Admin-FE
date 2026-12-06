import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import { AppHeader } from './components/AppHeader';
import { AppSidebar } from './components/AppSidebar';
import { useErpStore } from '../../stores/useErpStore';
import { appColors, layoutSizes } from '../../theme/tokens';
import { useAccess } from '../../hooks/useAccess';
import { useAuthStore } from '../../stores/useAuthStore';
import { getCurrentNavigation } from './navigation';
import { FormButton } from '../../components/forms/FormControls';

export const AppLayout: React.FC = () => {
  const sidebarOpen = useErpStore(s => s.sidebarOpen);
  const toggleSidebar = useErpStore(s => s.toggleSidebar);
  const setSidebarOpen = useErpStore(s => s.setSidebarOpen);
  const pathname = useLocation().pathname.replace(/\/+$/, '');
  const isDashboard = pathname === '/dashboard';
  const pageLayout = getCurrentNavigation(pathname)?.layout;
  const isListing = pageLayout === 'listing' || pageLayout === 'form';
  const { canAccess, homePath } = useAccess();
  const logout = useAuthStore(state => state.logout);
  const content = !canAccess(pathname) && getCurrentNavigation(pathname)
    ? homePath ? <Navigate to={homePath} replace /> : <Box sx={{ p: 3 }}>
      <h2>No screen access</h2><p>Your account or role is inactive, or has no assigned screens.</p>
      <FormButton onClick={logout}>Sign out</FormButton>
    </Box> : <Outlet />;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: appColors.background }}>
      <AppHeader onToggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
      <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Box component="main" id="main-content" sx={{ ml: `${layoutSizes.rail}px`, minWidth: 0, overflowX: 'clip', p: isListing ? '0 8px 8px' : { xs: 1, sm: 2 },
        minHeight: `calc(100dvh - ${layoutSizes.header}px)`, height: isListing ? `calc(100dvh - ${layoutSizes.header}px)` : undefined,
        boxSizing: 'border-box', display: isDashboard || isListing ? 'flex' : 'block', flexDirection: 'column' }}>
        {isDashboard || isListing ? content : <Box sx={{ border: `1px solid ${appColors.divider}`, borderRadius: '12px', bgcolor: appColors.paper, minHeight: `calc(100vh - ${layoutSizes.header + 32}px)` }}>
          <Box sx={{ p: { xs: 1.5, sm: 2 }, minWidth: 0 }}>{content}</Box>
        </Box>}
      </Box>
    </Box>
  );
};
