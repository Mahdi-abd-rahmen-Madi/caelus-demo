import { Box, CircularProgress, CssBaseline, ThemeProvider, Typography, createTheme } from '@mui/material';
import { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { AuthProvider } from './context/AuthContext';
import './i18n';
import { initWebVitals } from './utils/webVitals';
import { setupMockApiInterceptor } from './services/mockApiInterceptor';

// Lazy load pages to reduce initial bundle size
const Dashboard = lazy(() => import('./pages/dashboard'));
const WebVitalsDashboard = lazy(() => import('./components/WebVitalsDashboard'));

const theme = createTheme({
  typography: {
    fontFamily: '"Inter", "system-ui", "Avenir", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    subtitle2: {
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    button: {
      fontWeight: 500,
    },
  },
  palette: {
    mode: 'light',
    primary: {
      main: '#3b82f6',
      light: '#60a5fa',
      dark: '#2563eb',
    },
    secondary: {
      main: '#8b5cf6',
      light: '#a78bfa',
      dark: '#7c3aed',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            transform: 'translateY(-1px)',
          },
          transition: 'all 0.2s ease-in-out',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0, 0, 0, 0.04)',
        },
      },
    },
  },
});

// Loading component for Suspense
const AppLoading = () => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      width: '100vw',
      bgcolor: '#f8fafc',
      gap: 2.5,
    }}
  >
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        animation: 'pulse 2s infinite ease-in-out',
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          bgcolor: 'primary.main',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          fontWeight: 700,
          fontSize: 22,
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
        }}
      >
        C
      </Box>
      <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '-0.02em' }}>
        CAELUS
      </Typography>
    </Box>
    <CircularProgress size={28} />
  </Box>
);

function App() {
  useEffect(() => {
    // Setup mock API interceptor for demo
    setupMockApiInterceptor();

    // Defer Web Vitals initialization to avoid blocking initial render
    const timer = setTimeout(() => {
      initWebVitals();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppStateProvider>
          <Suspense fallback={<AppLoading />}>
            <Router basename={import.meta.env.BASE_URL}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                {/* Catch all route - redirect to dashboard */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Router>
            <Suspense fallback={<div />}>
              <WebVitalsDashboard />
            </Suspense>
          </Suspense>
        </AppStateProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
