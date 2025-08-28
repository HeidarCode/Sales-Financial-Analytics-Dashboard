import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations
import enTranslations from './locales/en.json';
import faTranslations from './locales/fa.json';

const resources = {
  en: {
    translation: enTranslations,
  },
  fa: {
    translation: faTranslations,
  },
};

// Custom language change handler for RTL/LTR and theme updates
const handleLanguageChange = (lng) => {
  // Update document direction
  const isRTL = lng === 'fa';
  const direction = isRTL ? 'rtl' : 'ltr';
  
  document.documentElement.dir = direction;
  document.documentElement.lang = lng;
  
  // Store language and direction preferences
  localStorage.setItem('language', lng);
  localStorage.setItem('direction', direction);
  
  // Dispatch custom event for theme context to listen
  window.dispatchEvent(new CustomEvent('languageChanged', { 
    detail: { language: lng, direction } 
  }));
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    lng: localStorage.getItem('language') || 'en', // Use stored language or default to English
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'language',
    },
    
    react: {
      useSuspense: false, // Disable suspense for better error handling
    },
  });

// Listen for language changes
i18n.on('languageChanged', handleLanguageChange);

// Set initial direction and language
const initialLang = i18n.language || 'en';
handleLanguageChange(initialLang);

// Export helper function for changing language globally
export const changeLanguage = (lng) => {
  i18n.changeLanguage(lng);
  handleLanguageChange(lng);
};

export default i18n; 