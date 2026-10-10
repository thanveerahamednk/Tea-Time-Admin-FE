import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container } from '@mui/material';
import { AppHeader } from './components/AppHeader';
import { AppSidebar } from './components/AppSidebar';
import { useErpStore } from '../../stores/useErpStore';

export const AppLayout: React.FC = () => {
  const sidebarOpen = useErpStore((s) => s.sidebarOpen);
  const toggleSidebar = useErpStore((s) => s.toggleSidebar);
  const setSidebarOpen = useErpStore((s) => s.setSidebarOpen);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#F8FAFC' }}>
      {/* Persistent Global AppBar */}
      <AppHeader onToggleSidebar={toggleSidebar} />

      <Box sx={{ display: 'flex', flexGrow: 1, position: 'relative' }}>
        {/* Global Drawer Sidebar - closes when clicked outside */}
        <AppSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Dynamic Route Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3, md: 3.5 },
            width: '100%',
            minHeight: 'calc(100vh - 64px)',
            overflowX: 'clip',
          }}
        >
          <Container maxWidth="xl" sx={{ p: '0 !important' }}>
            <Outlet />
          </Container>
        </Box>
      </Box>
    </Box>
  );
};
