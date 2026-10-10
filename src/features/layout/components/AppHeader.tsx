import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Badge,
  Menu,
  MenuItem,
  Divider,
  Button,
  Chip,
  Tooltip,
  Drawer,
  List,
  ListItem,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import SyncIcon from '@mui/icons-material/Sync';
import { useNavigate } from 'react-router-dom';
import { useErpStore } from '../../../stores/useErpStore';
import { useAuthStore } from '../../../stores/useAuthStore';
import { TeaTimeLogo } from '../../../assets/TeaTimeLogo';

interface AppHeaderProps {
  onToggleSidebar: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onToggleSidebar }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const {
    timeRange,
    setTimeRange,
    alerts,
    markAlertAsRead,
  } = useErpStore();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [alertsDrawerOpen, setAlertsDrawerOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const unreadAlertsCount = alerts.filter((a) => !a.isRead).length;

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileClose();
    logout();
    navigate('/login');
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 400);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: '#0F172A',
          color: '#F8FAFC',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ minHeight: '64px !important', px: { xs: 1.5, md: 3 }, gap: 2 }}>
          {/* Sidebar Toggle Button */}
          <IconButton
            edge="start"
            color="inherit"
            aria-label="toggle navigation sidebar"
            onClick={onToggleSidebar}
            sx={{ mr: { xs: 0, sm: 1 }, color: '#94A3B8', '&:hover': { color: '#FFFFFF' } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Brand Logo in Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              userSelect: 'none',
              mr: 2,
            }}
            onClick={() => navigate('/dashboard')}
          >
            <TeaTimeLogo variant="horizontal" size="small" />
          </Box>

          {/* Time Range Filter (Today / Yesterday / Week / Month) */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', bgcolor: 'rgba(255, 255, 255, 0.06)', borderRadius: 1.5, p: 0.5 }}>
            {(['TODAY', 'YESTERDAY', 'THIS_WEEK', 'THIS_MONTH'] as const).map((r) => (
              <Button
                key={r}
                size="small"
                onClick={() => setTimeRange(r)}
                sx={{
                  color: timeRange === r ? '#FFFFFF' : '#94A3B8',
                  bgcolor: timeRange === r ? '#DC2626' : 'transparent',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  px: 1.25,
                  py: 0.4,
                  minWidth: 'auto',
                  borderRadius: 1,
                  '&:hover': {
                    bgcolor: timeRange === r ? '#DC2626' : 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                {r.replace('_', ' ')}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Sync status indicator */}
          <Tooltip title="Live F&B POS Kitchen Stream Active">
            <Box
              onClick={handleManualRefresh}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 0.75,
                px: 1.25,
                py: 0.5,
                borderRadius: 1,
                bgcolor: 'rgba(22, 163, 74, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.25)',
                cursor: 'pointer',
              }}
            >
              <SyncIcon
                sx={{
                  color: '#22C55E',
                  fontSize: 15,
                  animation: isRefreshing ? 'spin 1s linear infinite' : 'none',
                  '@keyframes spin': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                  },
                }}
              />
              <Typography sx={{ color: '#22C55E', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.02em' }}>
                LIVE FEED
              </Typography>
            </Box>
          </Tooltip>

          {/* Operational Alerts Bell */}
          <Tooltip title="Operational Notifications & Stock Alerts">
            <IconButton
              color="inherit"
              onClick={() => setAlertsDrawerOpen(true)}
              sx={{ color: '#94A3B8', '&:hover': { color: '#FFFFFF' } }}
            >
              <Badge badgeContent={unreadAlertsCount} color="error" max={9}>
                <NotificationsOutlinedIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* User Profile Header */}
          <Box
            onClick={handleProfileClick}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              cursor: 'pointer',
              p: 0.5,
              borderRadius: 2,
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' },
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                bgcolor: '#DC2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.875rem',
              }}
            >
              {user?.name ? user.name.charAt(0) : 'T'}
            </Box>
            <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left', lineHeight: 1 }}>
              <Typography sx={{ color: '#F8FAFC', fontSize: '0.8125rem', fontWeight: 600 }}>
                {user?.name || 'Administrator'}
              </Typography>
              <Typography sx={{ color: '#EA580C', fontSize: '0.7rem', fontWeight: 600 }}>
                {user?.role.replace('_', ' ') || 'SUPER ADMIN'}
              </Typography>
            </Box>
          </Box>

          {/* User Dropdown Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{
              paper: {
                sx: {
                  bgcolor: '#0F172A',
                  color: '#F8FAFC',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  minWidth: 230,
                  mt: 1,
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#FFFFFF' }}>
                {user?.name}
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                {user?.email}
              </Typography>
              <Box sx={{ mt: 0.5 }}>
                <Chip
                  label={user?.department || 'Executive HQ'}
                  size="small"
                  sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#CBD5E1', fontSize: '0.7rem' }}
                />
              </Box>
            </Box>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }} />
            <MenuItem onClick={handleLogout} sx={{ color: '#EF4444', fontSize: '0.84375rem', gap: 1 }}>
              <LogoutIcon fontSize="small" />
              Sign Out of Terminal
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Operational Alerts Drawer */}
      <Drawer
        anchor="right"
        open={alertsDrawerOpen}
        onClose={() => setAlertsDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: { xs: 320, sm: 380 },
              bgcolor: '#0F172A',
              color: '#F8FAFC',
              p: 2.5,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, pb: 1.5, borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WarningAmberIcon sx={{ color: '#F59E0B' }} />
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>
              Operational Alerts ({alerts.length})
            </Typography>
          </Box>
          <Button
            size="small"
            sx={{ color: '#94A3B8', fontSize: '0.75rem' }}
            onClick={() => setAlertsDrawerOpen(false)}
          >
            Close
          </Button>
        </Box>

        <List sx={{ p: 0 }}>
          {alerts.map((alert) => (
            <ListItem
              key={alert.id}
              sx={{
                bgcolor: alert.isRead ? 'rgba(255, 255, 255, 0.02)' : 'rgba(220, 38, 38, 0.08)',
                border: '1px solid',
                borderColor: alert.isRead ? 'rgba(255, 255, 255, 0.06)' : 'rgba(220, 38, 38, 0.25)',
                borderRadius: 2,
                mb: 1.5,
                p: 1.5,
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', mb: 0.5 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.84375rem', color: '#F8FAFC' }}>
                  {alert.title}
                </Typography>
                <Chip
                  label={alert.severity.toUpperCase()}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: '0.625rem',
                    bgcolor: alert.severity === 'high' ? '#DC2626' : alert.severity === 'medium' ? '#EA580C' : '#475569',
                    color: '#FFFFFF',
                  }}
                />
              </Box>
              <Typography sx={{ fontSize: '0.78125rem', color: '#94A3B8', mb: 1 }}>
                {alert.description}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <Typography sx={{ fontSize: '0.71875rem', color: '#64748B' }}>
                  {alert.outletName} · {alert.timestamp}
                </Typography>
                {!alert.isRead && (
                  <Button
                    size="small"
                    onClick={() => markAlertAsRead(alert.id)}
                    sx={{ color: '#22C55E', fontSize: '0.7rem', p: 0, minWidth: 0 }}
                  >
                    Mark resolved
                  </Button>
                )}
              </Box>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};
