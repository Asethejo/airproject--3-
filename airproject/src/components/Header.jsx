import React, { useState, useEffect } from 'react';
import { Wind, Home, TrendingUp, Map, History, Bell, Menu, X, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppTheme } from '../theme';
import { 
  useMediaQuery, Drawer, IconButton, Box, Stack, 
  List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider,
  Select, MenuItem, FormControl, Avatar, Typography, Fade
} from '@mui/material';
import { getAQILevel } from '../services/api';
import InstallPrompt from './InstallPrompt';
import { useLocationTranslation } from '../hooks/useLocationTranslation';

const TABS = [
  { id: 'dashboard', i18nKey: 'navigation.dashboard', icon: <Home size={20} /> },
  { id: 'forecast', i18nKey: 'navigation.forecast', icon: <TrendingUp size={20} /> },
  { id: 'route', i18nKey: 'navigation.planner', icon: <Map size={20} /> },
  { id: 'history', i18nKey: 'navigation.history', icon: <History size={20} /> },
  { id: 'alerts', i18nKey: 'navigation.alerts', icon: <Bell size={20} /> }
];

export default function Header({ user, onLogout, activeView, onChangeView, selectedCity }) {
  const { t, i18n } = useTranslation();
  const { tLocation } = useLocationTranslation();
  const { themeMode, changeTheme } = useAppTheme();
  const [time, setTime] = useState(new Date());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width:1000px)');
  const isStrictMobile = useMediaQuery('(max-width:639px)');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleNavClick = (tabId) => {
    onChangeView(tabId);
    setDrawerOpen(false);
  };

  const aqiInfo = selectedCity ? getAQILevel(selectedCity.aqi) : null;

  const renderMobilePremiumHeader = () => (
    <Fade in={true} timeout={400}>
      <Box 
        className="glass-card" 
        sx={{ 
          p: '20px', 
          borderRadius: '24px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '16px',
          mb: 2,
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle glass accent background to mimic the premium glow */}
        <Box sx={{
          position: 'absolute',
          top: '-50%', right: '-20%',
          width: '200px', height: '200px',
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
          opacity: 0.05,
          zIndex: 0,
          pointerEvents: 'none'
        }} />

        {/* Row 1: Menu Button, Centered Title, Logo */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ position: 'relative', zIndex: 1, width: '100%' }}>
          
          {/* Left: Hamburger Menu */}
          <IconButton 
            onClick={() => setDrawerOpen(true)}
            sx={{ 
              bgcolor: 'var(--bg-secondary)', 
              color: 'var(--text-primary)',
              border: '1px solid var(--overlay-border)',
              width: 48,
              height: 48,
              borderRadius: '50%',
              flexShrink: 0,
              '&:hover': { bgcolor: 'var(--overlay-bg)' }
            }}
          >
            <Menu size={22} />
          </IconButton>

          {/* Center: App Title & Subtitle */}
          <Box sx={{ flex: 1, textAlign: 'center', px: 1, minWidth: 0 }}>
            <Typography variant="h6" fontWeight="900" noWrap sx={{ color: 'var(--text-primary)', lineHeight: 1.2, fontSize: '1.35rem', letterSpacing: '0.2px' }}>
              AirIndx
            </Typography>
            <Typography variant="caption" noWrap sx={{ color: 'var(--text-secondary)', fontSize: '0.68rem', display: 'block', mt: 0.5 }}>
              Interactive Air Quality Platform
            </Typography>
          </Box>

          {/* Right: Purple Rounded Logo */}
          <Box sx={{ 
            bgcolor: 'var(--accent)', 
            color: 'var(--bg-primary)',
            width: 48, 
            height: 48, 
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Wind size={26} />
          </Box>
        </Stack>

        <Divider sx={{ borderColor: 'var(--overlay-border)', opacity: 0.6 }} />

        {/* Row 2: User Profile & Location/AQI */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ position: 'relative', zIndex: 1 }}>
          {/* Left: Avatar & Plan */}
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flex: 1, minWidth: 0 }}>
            <Avatar sx={{ 
              bgcolor: 'var(--accent)', 
              color: 'var(--bg-primary)',
              width: 40, height: 40,
              fontWeight: '700',
              fontSize: '0.9rem'
            }}>
              {user ? user.name.substring(0, 2).toUpperCase() : 'SB'}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" fontWeight="700" noWrap sx={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                {user ? user.name : 'Guest User'}
              </Typography>
              <Box sx={{ 
                bgcolor: 'var(--bg-secondary)',
                color: 'var(--accent)',
                px: 1, py: 0.2, 
                borderRadius: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.65rem',
                fontWeight: 600,
                mt: 0.5,
                border: '1px solid var(--overlay-border)'
              }}>
                {user ? (user.plan || 'Free Plan') : 'Free Plan'}
              </Box>
            </Box>
          </Stack>

          <Divider orientation="vertical" flexItem sx={{ borderColor: 'var(--overlay-border)', mx: 1.5, opacity: 0.6 }} />

          {/* Right: Location & Dynamic AQI */}
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flex: 1, justifyContent: 'flex-end', minWidth: 0 }}>
            <Box sx={{ color: 'var(--accent)', display: 'flex', alignItems: 'center' }}>
              <MapPin size={22} />
            </Box>
            <Box sx={{ minWidth: 0, textAlign: 'right' }}>
              <Typography variant="body2" fontWeight="700" noWrap sx={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>
                {selectedCity ? `${tLocation(selectedCity.name)}, ${tLocation(selectedCity.state) || 'India'}` : 'Select a City'}
              </Typography>
              {selectedCity && aqiInfo && (
                <Stack direction="row" alignItems="center" spacing={0.8} justifyContent="flex-end" sx={{ mt: 0.5 }}>
                  <Typography variant="caption" fontWeight="700" sx={{ color: aqiInfo.color, fontSize: '0.7rem' }}>
                    AQI: {selectedCity.aqi}
                  </Typography>
                  <Box sx={{ 
                    width: 6, height: 6, 
                    borderRadius: '50%', 
                    bgcolor: aqiInfo.color,
                    boxShadow: `0 0 6px ${aqiInfo.color}`
                  }} />
                </Stack>
              )}
            </Box>
          </Stack>
        </Stack>
      </Box>
    </Fade>
  );

  const renderDesktopTabletHeader = () => (
    <header className="dashboard-header glass-card">
      <div className="header-left">
        {isMobile ? (
          <IconButton 
            onClick={() => setDrawerOpen(true)} 
            sx={{ color: 'var(--text-primary)' }}
            aria-label="Menu"
          >
            <Menu />
          </IconButton>
        ) : (
          <>
            {user ? (
              TABS.map((tab) => (
                <button
                  key={tab.id}
                  className={`nav-link nav-link-btn ${activeView === tab.id ? 'active' : ''}`}
                  onClick={() => onChangeView(tab.id)}
                >
                  {t(tab.i18nKey)}
                </button>
              ))
            ) : (
              <>
                <a href="#air-quality" className="nav-link active">{t('navigation.dashboard')}</a>
                <a href="#monitors" className="nav-link">{t('navigation.airMonitors')}</a>
                <a href="#discover" className="nav-link">{t('navigation.discover')}</a>
              </>
            )}
          </>
        )}
      </div>

      <div className="header-center">
        <div className="logo-container">
          <div className="logo-icon-wrapper">
            <Wind className="logo-icon animate-spin-slow" size={20} />
          </div>
          <span className="logo-text">AirIndx <span className="logo-accent">India</span></span>
        </div>
      </div>

      <div className="header-right">
        {!isMobile && (
          <>
            <InstallPrompt />
            <select 
              value={themeMode} 
              onChange={(e) => changeTheme(e.target.value)}
              aria-label="Select Theme"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--overlay-border)', color: 'var(--text-primary)', padding: '4px 8px', borderRadius: '6px', marginRight: '8px', marginLeft: '8px', outline: 'none', cursor: 'pointer' }}
            >
              <option value="dark">🌙 Dark</option>
              <option value="light">☀️ Light</option>
              <option value="system">💻 System</option>
            </select>
            <select 
              value={i18n.language || 'en'} 
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              aria-label="Select Language"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--overlay-border)', color: 'var(--text-primary)', padding: '4px 8px', borderRadius: '6px', marginRight: '16px', outline: 'none', cursor: 'pointer' }}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="te">తెలుగు</option>
              <option value="ta">தமிழ்</option>
            </select>
            <div className="live-status">
              <span className="pulse-dot"></span>
              <span className="status-label">{t('header.live')} {formatDate(time)} {formatTime(time)}</span>
            </div>
          </>
        )}
        
        {user ? (
          <div className="user-profile-menu">
            <span className="user-name-tag">{user.name}</span>
            <button className="btn-logout" onClick={onLogout} title={t('header.logout')}>
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
          </div>
        ) : (
          !isMobile && (
            <>
              <a href="#about" className="nav-link">{t('navigation.about')}</a>
              <a href="#tech" className="nav-link">{t('navigation.tech')}</a>
              <button className="btn-get-started">{t('navigation.getStarted')}</button>
            </>
          )
        )}
      </div>
    </header>
  );

  return (
    <>
      {isStrictMobile ? renderMobilePremiumHeader() : renderDesktopTabletHeader()}
      
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 320,
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            borderRight: '1px solid var(--overlay-border)',
            backgroundImage: 'var(--bg-gradient)',
          }
        }}
      >
        <Box sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <div className="logo-container" style={{ margin: 0 }}>
              <div className="logo-icon-wrapper" style={{ width: 40, height: 40 }}>
                <Wind className="logo-icon animate-spin-slow" size={24} />
              </div>
              <div>
                <span className="logo-text" style={{ fontSize: '1.4rem', display: 'block' }}>🌍 AirIndx</span>
              </div>
            </div>
            <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: 'var(--text-primary)' }}>
              <X size={24} />
            </IconButton>
          </Stack>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Interactive Air Quality Platform
          </p>
        </Box>
        
        <Divider sx={{ borderColor: 'var(--overlay-border)' }} />

        <List sx={{ px: 1, py: 2 }}>
          {user ? (
            TABS.map((tab) => (
              <ListItem key={tab.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton 
                  selected={activeView === tab.id}
                  onClick={() => handleNavClick(tab.id)}
                  sx={{ 
                    borderRadius: '12px',
                    '&.Mui-selected': {
                      backgroundColor: 'var(--accent)',
                      color: '#05060d',
                      '&:hover': {
                        backgroundColor: 'var(--accent)'
                      },
                      '& .MuiListItemIcon-root': {
                        color: '#05060d'
                      }
                    }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: activeView === tab.id ? '#05060d' : 'var(--text-secondary)' }}>
                    {tab.icon}
                  </ListItemIcon>
                  <ListItemText primary={t(tab.i18nKey)} primaryTypographyProps={{ fontWeight: activeView === tab.id ? 600 : 500 }} />
                </ListItemButton>
              </ListItem>
            ))
          ) : (
            <>
              <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton onClick={() => setDrawerOpen(false)} sx={{ borderRadius: '12px' }}>
                  <ListItemIcon sx={{ minWidth: 40, color: 'var(--text-secondary)' }}><Home size={20} /></ListItemIcon>
                  <ListItemText primary={t('navigation.dashboard')} />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton onClick={() => setDrawerOpen(false)} sx={{ borderRadius: '12px' }}>
                  <ListItemIcon sx={{ minWidth: 40, color: 'var(--text-secondary)' }}><Wind size={20} /></ListItemIcon>
                  <ListItemText primary={t('navigation.airMonitors')} />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>
        
        <Divider sx={{ borderColor: 'var(--overlay-border)' }} />

        <Box sx={{ p: 3, mt: 'auto' }}>
          <Stack spacing={3}>
            <FormControl fullWidth size="small">
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 600 }}>Theme</p>
              <Select
                value={themeMode}
                onChange={(e) => changeTheme(e.target.value)}
                sx={{
                  color: 'var(--text-primary)',
                  borderRadius: '10px',
                  '.MuiOutlinedInput-notchedOutline': { borderColor: 'var(--overlay-border)' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--accent)' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--accent)' },
                  '.MuiSvgIcon-root': { color: 'var(--text-secondary)' }
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      bgcolor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--overlay-border)'
                    }
                  }
                }}
              >
                <MenuItem value="light">☀️ Light</MenuItem>
                <MenuItem value="dark">🌙 Dark</MenuItem>
                <MenuItem value="system">💻 System</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 600 }}>Language</p>
              <Select
                value={i18n.language || 'en'}
                onChange={(e) => i18n.changeLanguage(e.target.value)}
                sx={{
                  color: 'var(--text-primary)',
                  borderRadius: '10px',
                  '.MuiOutlinedInput-notchedOutline': { borderColor: 'var(--overlay-border)' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--accent)' },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--accent)' },
                  '.MuiSvgIcon-root': { color: 'var(--text-secondary)' }
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      bgcolor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--overlay-border)'
                    }
                  }
                }}
              >
                <MenuItem value="en">English</MenuItem>
                <MenuItem value="hi">हिन्दी (Hindi)</MenuItem>
                <MenuItem value="te">తెలుగు (Telugu)</MenuItem>
                <MenuItem value="ta">தமிழ் (Tamil)</MenuItem>
              </Select>
            </FormControl>
            <InstallPrompt />
          </Stack>
        </Box>
      </Drawer>
    </>
  );
}
