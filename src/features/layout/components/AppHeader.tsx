import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  AppBar, Avatar, Badge, Box, Button, ButtonBase, Chip, Divider, Drawer,
  IconButton, List, ListItem, Menu, MenuItem, Toolbar, Tooltip, Typography,
} from '@mui/material';
import { AlertTriangle, Bell, Check, LogOut, Menu as MenuIcon, RefreshCw, Settings2, UsersRound, X } from 'lucide-react';
import { useScopedErpStore } from '../../../hooks/useScopedErpStore';
import { useAccess } from '../../../hooks/useAccess';
import { useAuthStore } from '../../../stores/useAuthStore';
import { TeaTimeLogo } from '../../../assets/TeaTimeLogo';
import johnDoeAvatar from '../../../assets/john-doe.jpg';
import { appColors, layoutSizes } from '../../../theme/tokens';

interface AppHeaderProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ onToggleSidebar, sidebarOpen }) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, logout } = useAuthStore();
  const { alerts, markAlertAsRead } = useScopedErpStore();
  const { canAccess, role, homePath } = useAccess();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const unreadCount = alerts.filter(alert => !alert.isRead).length;

  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try { await queryClient.invalidateQueries(); }
    finally { setIsRefreshing(false); }
  };

  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{
        bgcolor: appColors.paper, color: appColors.text,
        height: layoutSizes.header,
        borderBottom: `1px solid ${appColors.divider}`, zIndex: theme => theme.zIndex.drawer + 1,
      }}>
        <Toolbar disableGutters sx={{ minHeight: `${layoutSizes.header - 1}px !important`, px: { xs: 1, sm: 1.5 }, gap: { xs: 0.5, sm: 1 } }}>
          <IconButton onClick={onToggleSidebar} aria-label={sidebarOpen ? 'Collapse navigation' : 'Expand navigation'}
            aria-expanded={sidebarOpen} aria-controls="app-navigation" sx={{ width: 40, height: 40, color: appColors.muted }}>
            <MenuIcon size={21} strokeWidth={1.8} />
          </IconButton>
          <ButtonBase component={Link} to={homePath ?? '/dashboard'} aria-label="TeaTime home" sx={{ borderRadius: 1, mr: { xs: 0.5, md: 3 },
            '& .login-restaurant-logo': { gap: '7px' },
            '& .login-restaurant-emblem svg': { width: 30, height: 34 },
            '& .login-restaurant-wordmark': { fontSize: 23, letterSpacing: '-0.9px' },
            '& .login-restaurant-wordmark + span': { fontSize: 7, letterSpacing: '0.24em', mt: '1px', pl: '1px' },
          }}><TeaTimeLogo variant="restaurant" /></ButtonBase>
          <Box sx={{ flex: 1 }} />
          <Tooltip title="Refresh data">
            <IconButton aria-label="Refresh data" onClick={handleRefresh} disabled={isRefreshing} aria-busy={isRefreshing}
              sx={{ color: appColors.muted, width: 36, height: 36,
                '& svg': { animation: isRefreshing ? 'app-refresh 0.8s linear infinite' : 'none' },
                '@keyframes app-refresh': { to: { transform: 'rotate(360deg)' } },
                '@media (prefers-reduced-motion: reduce)': { '& svg': { animation: 'none' } },
              }}><RefreshCw size={19} strokeWidth={1.8} /></IconButton>
          </Tooltip>
          {canAccess('/employees') && <Tooltip title="Employees">
            <IconButton component={Link} to="/employees" aria-label="Employees" sx={{ display: { xs: 'none', sm: 'inline-flex' }, color: appColors.muted, width: 36, height: 36 }}>
              <UsersRound size={20} strokeWidth={1.8} />
            </IconButton>
          </Tooltip>}
          <Tooltip title="Operational alerts">
            <IconButton aria-label={`Operational alerts, ${unreadCount} unread`} onClick={() => setAlertsOpen(true)}
              sx={{ color: appColors.muted, width: 36, height: 36 }}>
              <Badge badgeContent={unreadCount} color="primary" max={99} sx={{ '& .MuiBadge-badge': { minWidth: 16, height: 16, fontSize: 9, border: `2px solid ${appColors.paper}` } }}>
                <Bell size={20} strokeWidth={1.8} />
              </Badge>
            </IconButton>
          </Tooltip>
          <Divider orientation="vertical" flexItem sx={{ my: 1.75, mx: 0.5 }} />
          <ButtonBase id="profile-button" onClick={e => setAnchorEl(e.currentTarget)} aria-label="Open account menu"
            aria-controls={anchorEl ? 'account-menu' : undefined} aria-haspopup="true" aria-expanded={Boolean(anchorEl)}
            sx={{ p: 0.5, borderRadius: '50%', '&:hover': { bgcolor: appColors.hover } }}>
            <Avatar src={johnDoeAvatar} alt="John Doe" sx={{ width: 32, height: 32, bgcolor: appColors.sidebar }} />
          </ButtonBase>
          <Menu id="account-menu" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }} transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            slotProps={{ list: { 'aria-labelledby': 'profile-button' }, paper: { sx: { mt: 1, minWidth: 240, border: `1px solid ${appColors.divider}`, borderRadius: '12px' } } }}>
            <Box sx={{ px: 2, py: 1 }}>
              <Typography sx={{ fontSize: 13, fontWeight: 700 }}>{user?.name || 'Administrator'}</Typography>
              <Typography sx={{ fontSize: 11, color: appColors.muted, mt: 0.25 }}>{user?.email}</Typography>
              <Typography sx={{ fontSize: 10, color: appColors.muted, mt: 0.75 }}>{role?.name ?? 'No assigned role'}</Typography>
              <Typography sx={{ fontSize: 10, color: appColors.muted, mt: 0.75 }}>{user?.department}</Typography>
            </Box>
            <Divider />
            {canAccess('/settings') && <MenuItem onClick={() => { setAnchorEl(null); navigate('/settings'); }} sx={{ gap: 1.25, fontSize: 12 }}><Settings2 size={16} />Settings</MenuItem>}
            <MenuItem onClick={() => { setAnchorEl(null); logout(); navigate('/login'); }} sx={{ gap: 1.25, fontSize: 12, color: appColors.primary }}><LogOut size={16} />Sign out</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
      <Drawer anchor="right" open={alertsOpen} onClose={() => setAlertsOpen(false)}
        slotProps={{ paper: { sx: { width: { xs: 'min(360px, 100vw)', sm: 380 }, bgcolor: appColors.paper, p: 2.5 } } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pb: 2 }}>
          <AlertTriangle size={20} color={appColors.accent} />
          <Typography component="h2" sx={{ flex: 1, fontSize: 16, fontWeight: 750 }}>Operational alerts</Typography>
          <IconButton onClick={() => setAlertsOpen(false)} aria-label="Close alerts" size="small"><X size={19} /></IconButton>
        </Box>
        <Typography sx={{ color: appColors.muted, fontSize: 12, mb: 2 }}>{unreadCount} unread of {alerts.length} alerts</Typography>
        <List sx={{ p: 0 }}>
          {alerts.map(alert => <ListItem key={alert.id} sx={{
            flexDirection: 'column', alignItems: 'flex-start', p: 1.5, mb: 1.5, borderRadius: '12px',
            bgcolor: alert.isRead ? appColors.background : appColors.hover, border: `1px solid ${appColors.divider}`,
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: '100%', mb: 0.75 }}>
              <Typography sx={{ flex: 1, fontSize: 12, fontWeight: 700 }}>{alert.title}</Typography>
              <Chip label={alert.severity} size="small" color={alert.severity === 'high' ? 'error' : alert.severity === 'medium' ? 'warning' : 'default'} sx={{ height: 20, fontSize: 10 }} />
            </Box>
            <Typography sx={{ color: appColors.muted, fontSize: 12, mb: 1 }}>{alert.description}</Typography>
            <Typography sx={{ color: appColors.muted, fontSize: 10 }}>{alert.outletName} · {alert.timestamp}</Typography>
            {!alert.isRead && <Button onClick={() => markAlertAsRead(alert.id)} size="small" startIcon={<Check size={14} />} sx={{ mt: 1, fontSize: 11 }}>Mark resolved</Button>}
          </ListItem>)}
          {alerts.length === 0 && <Typography sx={{ p: 2, color: appColors.muted, fontSize: 13 }}>You’re all caught up.</Typography>}
        </List>
      </Drawer>
    </>
  );
};
