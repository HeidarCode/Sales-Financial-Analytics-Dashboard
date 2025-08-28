import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from 'react-query';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { Box, CircularProgress, Typography } from '@mui/material';
import Layout from './components/layout/Layout';
import './i18n/i18n';

// Lazy load components for better performance
const LazyDashboard = lazy(() => import('./pages/Dashboard'));
const LazyAnalytics = lazy(() => import('./pages/Analytics'));
const LazyCustomers = lazy(() => import('./pages/Customers'));
const LazyTransactions = lazy(() => import('./pages/Transactions'));
const LazyReports = lazy(() => import('./pages/Reports'));
const LazyProfile = lazy(() => import('./pages/Profile'));
const LazySettings = lazy(() => import('./pages/Settings'));

// Loading component for Suspense fallback
const LoadingFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      gap: 2,
    }}
  >
    <CircularProgress size={60} />
    <Typography variant="h6" color="text.secondary">
      Loading...
    </Typography>
  </Box>
);

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});





// Main App Component
const AppContent = () => {
  const { theme } = useTheme();

  return (
    <MuiThemeProvider theme={theme}>
      <Router>
        <Routes>
          {/* Main Routes */}
          <Route
            path="/"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazyDashboard />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Analytics Route */}
          <Route
            path="/analytics"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazyAnalytics />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Customers Route */}
          <Route
            path="/customers"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazyCustomers />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Transactions Route */}
          <Route
            path="/transactions"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazyTransactions />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Reports Route */}
          <Route
            path="/reports"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazyReports />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Profile Route */}
          <Route
            path="/profile"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazyProfile />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Settings Route */}
          <Route
            path="/settings"
            element={
              <Layout>
                <Suspense fallback={<LoadingFallback />}>
                  <LazySettings />
                </Suspense>
              </Layout>
            }
          />
          
          {/* Add more routes here as needed */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </Router>
    </MuiThemeProvider>
  );
};

// Root App Component
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App; 