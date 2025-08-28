import React, { useMemo, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';

// Create RTL cache with stylis RTL plugin
const createRTLCache = (key) => {
  return createCache({
    key,
    stylisPlugins: [prefixer, rtlPlugin],
  });
};

// Create LTR cache (default)
const createLTRCache = (key) => {
  return createCache({
    key,
  });
};

const RTLThemeProvider = ({ children, theme, direction }) => {
  const cache = useMemo(() => {
    if (direction === 'rtl') {
      return createRTLCache('mui-rtl');
    }
    return createLTRCache('mui-ltr');
  }, [direction]);

  // Update document direction when theme changes
  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = direction === 'rtl' ? 'fa' : 'en';
    
    // Add transition class for smooth direction changes
    document.body.classList.add('direction-transition');
    
    // Remove transition class after animation completes
    const timer = setTimeout(() => {
      document.body.classList.remove('direction-transition');
    }, 200);
    
    return () => clearTimeout(timer);
  }, [direction]);

  return (
    <CacheProvider value={cache}>
      <MuiThemeProvider theme={theme}>
        {children}
      </MuiThemeProvider>
    </CacheProvider>
  );
};

export default RTLThemeProvider;






