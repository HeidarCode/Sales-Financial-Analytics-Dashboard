import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  Tooltip,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications,
  AccountCircle,
  Brightness4,
  Brightness7,
  Language,
  Logout,
  Settings,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

const Header = ({ onMenuClick, onLanguageChange }) => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { mode, toggleTheme, language, setLanguage, direction } = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const isRTL = direction === 'rtl';

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleProfileMenuClose();
    await logout();
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    if (onLanguageChange) {
      onLanguageChange(newLanguage);
    }
  };

  const isMenuOpen = Boolean(anchorEl);

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'background.paper',
        color: 'text.primary',
        boxShadow: 1,
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge={isRTL ? 'end' : 'start'}
          onClick={onMenuClick}
          sx={{ 
            mr: isRTL ? 0 : 2, 
            ml: isRTL ? 2 : 0,
            display: { sm: 'none' } 
          }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, fontWeight: 600 }}
        >
          {t('common.dashboard')}
        </Typography>

        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 1,
          flexDirection: isRTL ? 'row-reverse' : 'row'
        }}>
          {/* Theme Toggle */}
          <Tooltip title={mode === 'dark' ? 'Light Mode' : 'Dark Mode'}>
            <IconButton
              color="inherit"
              onClick={toggleTheme}
              sx={{ 
                ml: isRTL ? 0 : 1,
                mr: isRTL ? 1 : 0
              }}
            >
              {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Tooltip>

          {/* Language Toggle */}
          <Tooltip title="Change Language">
            <IconButton
              color="inherit"
              onClick={() => handleLanguageChange(language === 'en' ? 'fa' : 'en')}
              sx={{ 
                ml: isRTL ? 0 : 1,
                mr: isRTL ? 1 : 0
              }}
            >
              <Language />
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton 
              color="inherit" 
              sx={{ 
                ml: isRTL ? 0 : 1,
                mr: isRTL ? 1 : 0
              }}
            >
              <Badge badgeContent={4} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* User Menu */}
          <Tooltip title="Account">
            <IconButton
              edge={isRTL ? 'start' : 'end'}
              onClick={handleProfileMenuOpen}
              color="inherit"
              sx={{ 
                ml: isRTL ? 0 : 1,
                mr: isRTL ? 1 : 0
              }}
            >
              <Avatar
                src={user?.avatar}
                sx={{ width: 32, height: 32 }}
              >
                <AccountCircle />
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        {/* User Menu */}
        <Menu
          anchorEl={anchorEl}
          open={isMenuOpen}
          onClose={handleProfileMenuClose}
          onClick={handleProfileMenuClose}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
              mt: 1.5,
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: isRTL ? 1 : -0.5,
                mr: isRTL ? -0.5 : 1,
              },
              '&:before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                [isRTL ? 'left' : 'right']: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          }}
          transformOrigin={{ 
            horizontal: isRTL ? 'left' : 'right', 
            vertical: 'top' 
          }}
          anchorOrigin={{ 
            horizontal: isRTL ? 'left' : 'right', 
            vertical: 'bottom' 
          }}
        >
          <MenuItem onClick={handleProfileMenuClose}>
            <Avatar src={user?.avatar} />
            <Box>
              <Typography variant="subtitle2">
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
          </MenuItem>
          
          <Divider />
          
          <MenuItem onClick={handleProfileMenuClose}>
            <Settings sx={{ mr: isRTL ? 0 : 2, ml: isRTL ? 2 : 0 }} />
            {t('common.settings')}
          </MenuItem>
          
          <MenuItem onClick={handleLogout}>
            <Logout sx={{ mr: isRTL ? 0 : 2, ml: isRTL ? 2 : 0 }} />
            {t('common.logout')}
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header; 