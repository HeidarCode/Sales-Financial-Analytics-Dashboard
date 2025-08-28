import { createTheme } from '@mui/material/styles';

export const createAppTheme = (mode, direction = 'ltr') => {
  const isDark = mode === 'dark';
  const isRTL = direction === 'rtl';
  
  return createTheme({
    direction,
    palette: {
      mode,
      primary: {
        main: '#1976d2',
        light: '#42a5f5',
        dark: '#1565c0',
      },
      secondary: {
        main: '#dc004e',
        light: '#ff5983',
        dark: '#9a0036',
      },
      background: {
        default: isDark ? '#121212' : '#f5f5f5',
        paper: isDark ? '#1e1e1e' : '#ffffff',
      },
      text: {
        primary: isDark ? '#ffffff' : '#000000',
        secondary: isDark ? '#b0b0b0' : '#666666',
      },
      success: {
        main: '#4caf50',
        light: '#81c784',
        dark: '#388e3c',
      },
      warning: {
        main: '#ff9800',
        light: '#ffb74d',
        dark: '#f57c00',
      },
      error: {
        main: '#f44336',
        light: '#e57373',
        dark: '#d32f2f',
      },
      info: {
        main: '#2196f3',
        light: '#64b5f6',
        dark: '#1976d2',
      },
    },
    typography: {
      fontFamily: isRTL 
        ? '"Vazir", "Roboto", "Helvetica", "Arial", sans-serif'
        : '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 600,
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 600,
      },
      h3: {
        fontSize: '1.75rem',
        fontWeight: 500,
      },
      h4: {
        fontSize: '1.5rem',
        fontWeight: 500,
      },
      h5: {
        fontSize: '1.25rem',
        fontWeight: 500,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 500,
      },
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: isDark 
              ? '0 2px 8px rgba(0,0,0,0.3)'
              : '0 2px 8px rgba(0,0,0,0.1)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: isDark 
              ? '0 2px 8px rgba(0,0,0,0.3)'
              : '0 2px 8px rgba(0,0,0,0.1)',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
            borderRight: isRTL 
              ? 'none'
              : (isDark ? '1px solid #333333' : '1px solid #e0e0e0'),
            borderLeft: isRTL 
              ? (isDark ? '1px solid #333333' : '1px solid #e0e0e0')
              : 'none',
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            '&.Mui-selected': {
              '& .MuiListItemIcon-root': {
                color: 'primary.contrastText',
              },
            },
          },
        },
      },
      MuiListItemIcon: {
        styleOverrides: {
          root: {
            minWidth: 40,
            // RTL: icon on right, LTR: icon on left
            marginRight: isRTL ? 0 : undefined,
            marginLeft: isRTL ? 2 : undefined,
          },
        },
      },
      MuiListItemText: {
        styleOverrides: {
          root: {
            // RTL: text on left, LTR: text on right
            marginRight: isRTL ? 2 : 0,
            marginLeft: isRTL ? 0 : 2,
          },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: {
            // Ensure proper spacing in RTL
            paddingLeft: isRTL ? 2 : undefined,
            paddingRight: isRTL ? undefined : 2,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            // Ensure proper margins in RTL
            marginLeft: isRTL ? 1 : undefined,
            marginRight: isRTL ? undefined : 1,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            // RTL menu positioning
            transformOrigin: isRTL 
              ? { horizontal: 'left', vertical: 'top' }
              : { horizontal: 'right', vertical: 'top' },
          },
        },
      },
    },
  });
}; 