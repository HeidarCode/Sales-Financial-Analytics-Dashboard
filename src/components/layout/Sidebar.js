import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
} from '@mui/material';
import {
  Dashboard,
  People,
  Receipt,
  Assessment,
  Settings,
  Person,
  Analytics,
  TrendingUp,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const drawerWidth = 240;

const menuItems = [
  {
    text: 'navigation.home',
    icon: <Dashboard />,
    path: '/',
  },
  {
    text: 'navigation.analytics',
    icon: <Analytics />,
    path: '/analytics',
  },
  {
    text: 'navigation.customers',
    icon: <People />,
    path: '/customers',
  },
  {
    text: 'navigation.transactions',
    icon: <Receipt />,
    path: '/transactions',
  },
  {
    text: 'navigation.reports',
    icon: <Assessment />,
    path: '/reports',
  },

];

const secondaryMenuItems = [
  {
    text: 'navigation.profile',
    icon: <Person />,
    path: '/profile',
  },
  {
    text: 'navigation.settings',
    icon: <Settings />,
    path: '/settings',
  },
];

const Sidebar = ({ open, onClose, variant = 'permanent' }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { direction } = useTheme();
  const isRTL = direction === 'rtl';

  const handleNavigation = (path) => {
    navigate(path);
    if (variant === 'temporary') {
      onClose();
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box
        sx={{
          p: 2,
          borderBottom: 1,
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flexDirection: isRTL ? 'row-reverse' : 'row',
        }}
      >
        <TrendingUp color="primary" />
        <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Analytics
        </Typography>
      </Box>

      {/* Main Navigation */}
      <List sx={{ flexGrow: 1, pt: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={isActive(item.path)}
              sx={{
                mx: 1,
                borderRadius: 1,
                flexDirection: isRTL ? 'row-reverse' : 'row',
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                },
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive(item.path) ? 'primary.contrastText' : 'inherit',
                  // RTL: icon on right, LTR: icon on left
                  order: isRTL ? 1 : 0,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={t(item.text)}
                primaryTypographyProps={{
                  fontSize: '0.875rem',
                  fontWeight: isActive(item.path) ? 600 : 400,
                }}
                sx={{
                  // RTL: text on left, LTR: text on right
                  order: isRTL ? 0 : 1,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      {/* Secondary Navigation */}
      <List>
        {secondaryMenuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={isActive(item.path)}
              sx={{
                mx: 1,
                borderRadius: 1,
                flexDirection: isRTL ? 'row-reverse' : 'row',
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                },
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive(item.path) ? 'primary.contrastText' : 'inherit',
                  // RTL: icon on right, LTR: icon on left
                  order: isRTL ? 1 : 0,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={t(item.text)}
                primaryTypographyProps={{
                  fontSize: '0.875rem',
                  fontWeight: isActive(item.path) ? 600 : 400,
                }}
                sx={{
                  // RTL: text on left, LTR: text on right
                  order: isRTL ? 0 : 1,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: 1,
          borderColor: 'divider',
          textAlign: 'center',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          v1.0.0
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          // RTL: border on left, LTR: border on right
          borderRight: isRTL ? 'none' : 1,
          borderLeft: isRTL ? 1 : 'none',
          borderColor: 'divider',
        },
      }}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile.
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar; 