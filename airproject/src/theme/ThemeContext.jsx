import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { GlobalStyles } from '@mui/material';
import { darkTheme } from './darkTheme';
import { lightTheme } from './lightTheme';

const ThemeContext = createContext();

export function AppThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(() => {
    return localStorage.getItem('app-theme') || 'dark';
  });

  const [systemIsDark, setSystemIsDark] = useState(
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => setSystemIsDark(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const changeTheme = (mode) => {
    setThemeMode(mode);
    localStorage.setItem('app-theme', mode);
  };

  const actualMode = themeMode === 'system' ? (systemIsDark ? 'dark' : 'light') : themeMode;
  const theme = actualMode === 'light' ? lightTheme : darkTheme;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', actualMode);
  }, [actualMode]);


  const globalStyles = (
    <GlobalStyles
      styles={{
        ':root': {
          '--bg-primary': theme.palette.background.primary,
          '--bg-secondary': theme.palette.background.paper,
          '--card-bg': theme.palette.background.card,
          '--input-bg': theme.palette.background.input,
          '--card-border': theme.customVars.cardBorder,
          '--text-primary': theme.palette.text.primary,
          '--text-secondary': theme.palette.text.secondary,
          '--text-muted': theme.palette.text.muted,
          '--accent': theme.palette.primary.main,
          '--accent-glow': `rgba(${actualMode === 'light' ? '124, 58, 237' : '139, 92, 246'}, ${actualMode === 'light' ? '0.1' : '0.15'})`,
          
          '--card-shadow': theme.customVars.cardShadow,
          '--card-shadow-hover': theme.customVars.cardShadowHover,
          '--card-border-hover': theme.customVars.cardBorderHover,
          '--input-shadow': theme.customVars.inputShadow,
          '--input-shadow-focus': theme.customVars.inputShadowFocus,
          
          '--map-filter': theme.customVars.mapFilter,
          '--bg-gradient': theme.customVars.bgGradient,
          '--overlay-rgb': actualMode === 'light' ? '0, 0, 0' : '255, 255, 255',
          '--overlay-bg': theme.customVars.overlayBg,
          '--overlay-border': theme.customVars.overlayBorder,

          '--aqi-good': '#10b981',
          '--aqi-good-glow': `rgba(16, 185, 129, ${theme.customVars.aqiGlowOpacity})`,
          '--aqi-moderate': '#eab308',
          '--aqi-moderate-glow': `rgba(234, 179, 8, ${theme.customVars.aqiGlowOpacity})`,
          '--aqi-sensitive': '#f97316',
          '--aqi-sensitive-glow': `rgba(249, 115, 22, ${theme.customVars.aqiGlowOpacity})`,
          '--aqi-unhealthy': '#ef4444',
          '--aqi-unhealthy-glow': `rgba(239, 68, 68, ${theme.customVars.aqiGlowOpacity})`,
          '--aqi-very-unhealthy': '#a855f7',
          '--aqi-very-unhealthy-glow': `rgba(168, 85, 247, ${theme.customVars.aqiGlowOpacity})`,
          '--aqi-hazardous': '#7f1d1d',
          '--aqi-hazardous-glow': `rgba(127, 29, 29, ${theme.customVars.aqiGlowOpacity})`,
        },
        'body': {
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          backgroundImage: 'var(--bg-gradient)',
          transition: 'background-color 0.3s ease, color 0.3s ease'
        }
      }}
    />
  );

  return (
    <ThemeContext.Provider value={{ themeMode, actualMode, changeTheme }}>
      <ThemeProvider theme={theme}>
        {globalStyles}
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAppTheme = () => useContext(ThemeContext);
