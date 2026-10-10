import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  IconButton,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DashboardIcon from '@mui/icons-material/Dashboard';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import StorefrontIcon from '@mui/icons-material/Storefront';
import BadgeIcon from '@mui/icons-material/Badge';
import PersonIcon from '@mui/icons-material/Person';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import StoreIcon from '@mui/icons-material/Store';
import { TeaTimeLogo } from '../../../assets/TeaTimeLogo';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactElement;
  badge?: string;
  badgeColor?: 'default' | 'primary' | 'secondary' | 'error' | 'warning' | 'success';
}

const SIDEBAR_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: <DashboardIcon fontSize="small" />,
  },
  {
    label: 'Menus',
    path: '/menus',
    icon: <RestaurantMenuIcon fontSize="small" />,
  },
  {
    label: 'Products',
    path: '/products',
    icon: <FastfoodIcon fontSize="small" />,
  },
  {
    label: 'Inventory',
    path: '/inventory',
    icon: <Inventory2Icon fontSize="small" />,
  },
  {
    label: 'Outlets',
    path: '/outlets',
    icon: <StorefrontIcon fontSize="small" />,
    badge: '42',
    badgeColor: 'success',
  },
  {
    label: 'Employees',
    path: '/employees',
    icon: <BadgeIcon fontSize="small" />,
  },
  {
    label: 'User',
    path: '/user',
    icon: <PersonIcon fontSize="small" />,
  },
  {
    label: 'Expenses',
    path: '/expenses',
    icon: <ReceiptLongIcon fontSize="small" />,
  },
  {
    label: 'Store',
    path: '/store',
    icon: <StoreIcon fontSize="small" />,
  },
];

interface AppSidebarProps {
  open: boolean;
  onClose: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ open, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const drawerContent = (
    <Box
      sx={{
        width: 270,
        height: '100%',
        bgcolor: '#0B0F19',
        color: '#94A3B8',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Brand Header with Close Action */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <TeaTimeLogo variant="horizontal" size="small" />
        <IconButton
          onClick={onClose}
          size="small"
          aria-label="close navigation sidebar"
          sx={{
            color: '#94A3B8',
            '&:hover': { color: '#FFFFFF', bgcolor: 'rgba(255, 255, 255, 0.08)' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Nav Menu Items - Starts directly from Dashboard */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', py: 1.5 }}>
        <List sx={{ px: 1, py: 0.5 }}>
          {SIDEBAR_ITEMS.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (item.path === '/menus' && location.pathname === '/menu');
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => {
                    navigate(item.path);
                    onClose();
                  }}
                  sx={{
                    borderRadius: 1.5,
                    py: 1,
                    px: 1.5,
                    bgcolor: isActive ? 'rgba(220, 38, 38, 0.16)' : 'transparent',
                    color: isActive ? '#FFFFFF' : '#94A3B8',
                    borderLeft: isActive ? '3px solid #DC2626' : '3px solid transparent',
                    '&:hover': {
                      bgcolor: isActive ? 'rgba(220, 38, 38, 0.22)' : 'rgba(255, 255, 255, 0.05)',
                      color: '#FFFFFF',
                      '& .MuiListItemIcon-root': { color: '#FFFFFF' },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 34,
                      color: isActive ? '#DC2626' : '#64748B',
                      transition: 'color 0.2s',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: '0.875rem',
                          fontWeight: isActive ? 700 : 500,
                          color: 'inherit',
                        },
                      },
                    }}
                  />
                  {item.badge && (
                    <Chip
                      label={item.badge}
                      size="small"
                      color={item.badgeColor || 'default'}
                      sx={{
                        height: 20,
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        borderRadius: 1,
                        ...(item.badgeColor === 'error' && { bgcolor: '#DC2626', color: '#FFFFFF' }),
                        ...(item.badgeColor === 'success' && {
                          bgcolor: 'rgba(34, 197, 94, 0.15)',
                          color: '#22C55E',
                        }),
                        ...(item.badgeColor === 'warning' && {
                          bgcolor: 'rgba(245, 158, 11, 0.15)',
                          color: '#F59E0B',
                        }),
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant="temporary"
      anchor="left"
      open={open}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Better mobile/tablet performance
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(2px)',
          },
        },
      }}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 2,
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          width: 270,
          border: 'none',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};
