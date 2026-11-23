import { createTheme } from '@mui/material/styles';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    background: {
      primary: '#F5F7FB',
      paper: '#FFFFFF',
      card: 'rgba(255, 255, 255, 0.85)',
      input: '#FFFFFF'
    },
    primary: {
      main: '#7C3AED'
    },
    text: {
      primary: '#111827',
      secondary: '#6B7280',
      muted: '#9CA3AF'
    },
    divider: '#E2E8F0'
  },
  customVars: {
    cardBorder: '#E2E8F0',
    cardShadow: '0 8px 30px 0 rgba(0, 0, 0, 0.05)',
    cardShadowHover: '0 12px 35px 0 rgba(0, 0, 0, 0.08)',
    cardBorderHover: '#cbd5e1',
    inputShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
    inputShadowFocus: '0 4px 15px rgba(124, 58, 237, 0.15)',
    mapFilter: 'none',
    bgGradient: 'radial-gradient(circle at 10% 20%, rgba(124, 58, 237, 0.02) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(124, 58, 237, 0.02) 0%, transparent 40%)',
    overlayBg: 'rgba(0, 0, 0, 0.03)',
    overlayBorder: 'rgba(0, 0, 0, 0.05)',
    aqiGlowOpacity: '0.1'
  }
});
