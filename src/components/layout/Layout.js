import React, { useState } from 'react';
import {
  Box,
  CssBaseline,
  useMediaQuery,
  useTheme as useMuiTheme,
} from '@mui/material';
import { useTheme } from '../../contexts/ThemeContext';
import Header from './Header';
import Sidebar from './Sidebar';

const drawerWidth = 240;

const Layout = ({ children }) => {
  const { direction } = useTheme();
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const isRTL = direction === 'rtl';

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLanguageChange = (newLanguage) => {
    // Language change is handled by the theme context
    console.log('Language changed to:', newLanguage);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      
      {/* Header */}
      <Header
        onMenuClick={handleDrawerToggle}
        onLanguageChange={handleLanguageChange}
      />

      {/* Sidebar */}
      <Sidebar
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        variant={isMobile ? 'temporary' : 'permanent'}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 0,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: '64px', // Height of the header
          minHeight: 'calc(100vh - 64px)',
          backgroundColor: 'background.default',
          // RTL: margin on left, LTR: margin on right
          marginLeft: isRTL ? 0 : undefined,
          marginRight: isRTL ? undefined : 0,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout; 