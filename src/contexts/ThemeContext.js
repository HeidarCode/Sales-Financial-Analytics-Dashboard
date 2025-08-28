import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { createAppTheme } from '../theme/theme';
import { changeLanguage } from '../i18n/i18n';

const ThemeContext = createContext();

const initialState = {
  mode: localStorage.getItem('theme') || 'light',
  language: localStorage.getItem('language') || 'en',
  direction: localStorage.getItem('language') === 'fa' ? 'rtl' : 'ltr',
  theme: createAppTheme(
    localStorage.getItem('theme') || 'light',
    localStorage.getItem('language') === 'fa' ? 'rtl' : 'ltr'
  ),
};

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_THEME_MODE':
      return {
        ...state,
        mode: action.payload,
        theme: createAppTheme(action.payload, state.direction),
      };
    case 'SET_LANGUAGE':
      const direction = action.payload === 'fa' ? 'rtl' : 'ltr';
      return {
        ...state,
        language: action.payload,
        direction,
        theme: createAppTheme(state.mode, direction),
      };
    case 'SET_DIRECTION':
      return {
        ...state,
        direction: action.payload,
        theme: createAppTheme(state.mode, action.payload),
      };
    case 'SYNC_WITH_I18N':
      const { language: i18nLanguage, direction: i18nDirection } = action.payload;
      return {
        ...state,
        language: i18nLanguage,
        direction: i18nDirection,
        theme: createAppTheme(state.mode, i18nDirection),
      };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  useEffect(() => {
    // Update document direction when language changes
    document.documentElement.dir = state.direction;
    document.documentElement.lang = state.language;
    
    // Store direction preference in localStorage
    localStorage.setItem('direction', state.direction);
  }, [state.direction, state.language]);

  useEffect(() => {
    // Listen for global language changes from i18n
    const handleLanguageChange = (event) => {
      const { language, direction } = event.detail;
      dispatch({ type: 'SYNC_WITH_I18N', payload: { language, direction } });
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  // Initialize direction from localStorage on mount
  useEffect(() => {
    const savedDirection = localStorage.getItem('direction');
    if (savedDirection && savedDirection !== state.direction) {
      dispatch({ type: 'SET_DIRECTION', payload: savedDirection });
    }
  }, [state.direction]);

  const setThemeMode = (mode) => {
    localStorage.setItem('theme', mode);
    dispatch({ type: 'SET_THEME_MODE', payload: mode });
  };

  const setLanguage = (language) => {
    // Use the global i18n language changer instead of local state
    changeLanguage(language);
  };

  const setDirection = (direction) => {
    localStorage.setItem('direction', direction);
    dispatch({ type: 'SET_DIRECTION', payload: direction });
  };

  const toggleTheme = () => {
    const newMode = state.mode === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
  };

  const value = {
    ...state,
    setThemeMode,
    setLanguage,
    setDirection,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}; 