import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      primary: '#0B0C14',
      paper: '#161A2D',
      card: 'rgba(26, 29, 49, 0.65)',
      input: 'rgba(26, 29, 49, 0.7)'
    },
    primary: {
      main: '#8B5CF6'
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#A1A1AA',
      muted: '#62688f'
    },
    divider: '#2C2F45'
  },
  customVars: {
    cardBorder: '#2C2F45',
    cardShadow: '0 12px 40px 0 rgba(0, 0, 0, 0.4)',
    cardShadowHover: '0 16px 45px 0 rgba(0, 0, 0, 0.5)',
    cardBorderHover: 'rgba(255, 255, 255, 0.12)',
    inputShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
    inputShadowFocus: '0 4px 25px rgba(139, 92, 246, 0.25)',
    mapFilter: 'hue-rotate(220deg) invert(90%) contrast(100%) brightness(15%) saturate(140%)',
    bgGradient: 'radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.02) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(255, 255, 255, 0.02) 0%, transparent 40%)',
    overlayBg: 'rgba(255, 255, 255, 0.03)',
    overlayBorder: 'rgba(255, 255, 255, 0.04)',
    aqiGlowOpacity: '0.25'
  }
});
