import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Box, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Tooltip, Typography, useMediaQuery, useTheme } from '@mui/material';
import { X } from 'lucide-react';
import { appColors, layoutSizes } from '../../../theme/tokens';
import { getCurrentNavigation, navigationItems } from '../navigation';
import { useAccess } from '../../../hooks/useAccess';

interface AppSidebarProps {
  open: boolean;
  onClose: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ open, onClose }) => {
  const { pathname } = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const currentItem = getCurrentNavigation(pathname);
  const expanded = open && !isMobile;
  const { canAccess } = useAccess();
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || sidebarRef.current?.contains(target)) return;
      // The app bar toggle handles its own open/close action.
      if (target.closest('[aria-controls="app-navigation"]')) return;
      onClose();
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('click', handleOutsideClick, true);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleOutsideClick, true);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [expanded, onClose]);

  const renderNavigation = (showLabels: boolean, mobileDrawer = false) => (
    <Box component="nav" id={mobileDrawer || !isMobile || !open ? 'app-navigation' : undefined}
      aria-label="Main navigation"
      sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {mobileDrawer && (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 700 }}>Navigation</Typography>
          <IconButton onClick={onClose} aria-label="Close navigation" size="small"><X size={19} /></IconButton>
        </Box>
      )}
      <List sx={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden', p: 1 }}>
        {navigationItems.filter(item => !item.hiddenFromSidebar && canAccess(item.path)).map(item => {
          const active = currentItem?.path === item.path;
          const Icon = item.icon;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={showLabels ? '' : item.label} placement="right" arrow>
                <ListItemButton component={Link} to={item.path}
                  onClick={onClose}
                  selected={active} aria-label={item.label} aria-current={active ? 'page' : undefined}
                  sx={{
                    minHeight: 40, height: 40, width: '100%', px: '13px', gap: 1.5, borderRadius: '11px',
                    color: active ? '#fff' : appColors.muted,
                    bgcolor: '#ffffffdb', whiteSpace: 'nowrap',
                    '&.Mui-selected': { background: appColors.active, color: '#fff', boxShadow: '0 3px 8px #e51c2820' },
                    '&.Mui-selected:hover': { background: appColors.active, filter: 'brightness(1.04)' },
                    '&:hover': { bgcolor: appColors.hover, color: appColors.primary },
                    '&.Mui-focusVisible': { outline: `2px solid ${appColors.primary}`, outlineOffset: -2 },
                  }}>
                  <ListItemIcon sx={{ minWidth: 22, color: 'inherit', flexShrink: 0 }}><Icon size={20} strokeWidth={1.8} /></ListItemIcon>
                  {showLabels && <ListItemText primary={item.label} slotProps={{ primary: { sx: { fontSize: 12, fontWeight: active ? 700 : 500 } } }} />}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <Box component="aside" ref={sidebarRef} aria-label="Sidebar" sx={{
        position: 'fixed', top: layoutSizes.header, left: 0, bottom: 0,
        width: expanded ? layoutSizes.sidebar : layoutSizes.rail,
        zIndex: theme.zIndex.drawer, bgcolor: appColors.sidebar,
        borderRight: `1px solid ${appColors.divider}`,
        boxShadow: expanded ? '8px 0 24px #5e352410' : 'none',
        transition: theme.transitions.create('width', { duration: 180 }),
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}>
        {renderNavigation(expanded)}
      </Box>
      {isMobile && <Drawer open={open} onClose={onClose}
        slotProps={{ paper: { sx: { width: layoutSizes.sidebar, bgcolor: appColors.sidebar, borderRight: `1px solid ${appColors.divider}` } } }}>
        {renderNavigation(true, true)}
      </Drawer>}
    </>
  );
};
