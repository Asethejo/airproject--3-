import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import MainStats from '../components/MainStats';
import RiskCard from '../components/RiskCard';
import MapView from '../components/MapView';
import CitySelector from '../components/CitySelector';
import LocationConsent from '../components/LocationConsent';
import ForecastPanel from '../components/ForecastPanel';
import RoutePlanner from '../components/RoutePlanner';
import AlertsSettings from '../components/AlertsSettings';
import ExposureHistory from '../components/ExposureHistory';
import ReloadPrompt from '../components/ReloadPrompt';
import { useLocationTranslation } from '../hooks/useLocationTranslation';
import { useFavorites } from '../hooks/useFavorites';
import FavoriteButton from '../components/dashboard/FavoriteButton';
import FavoritesPopover from '../components/dashboard/FavoritesPopover';
import { AnimatePresence } from 'framer-motion';
import { normalizeSearchQuery } from '../utils/stringUtils';
import { searchAliases } from '../i18n/geo/searchAliases';
import { useAuth } from '../context/AuthContext';
import {
  getAQICities,
  logSearchQuery,
  getAQILevel,
  getHealthProfile,
  saveHealthProfile,
  getNotificationPrefs,
  saveNotificationPrefs,
  logExposure,
  getExposureHistory,
  clearExposureHistory
} from '../services/api';
import { Search, MessageCircle, Calendar, AlertTriangle, X, Bookmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Snackbar, Alert } from '@mui/material';

export default function Dashboard() {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  const { user, logout } = useAuth();
  
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchHistory, setSearchHistory] = useState(['Delhi', 'Mumbai', 'Bengaluru']);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  
  const { favorites, recentlyViewed, addRecentlyViewed, toast, closeToast } = useFavorites();
  const [showFavorites, setShowFavorites] = useState(false);
  const favoritesRef = useRef(null);

  // View navigation (dashboard / forecast / route / history / alerts)
  const [activeView, setActiveView] = useState('dashboard');

  // Location, health profile, notifications & exposure history
  const [userLocation, setUserLocation] = useState(null);
  const [healthProfile, setHealthProfile] = useState(getHealthProfile());
  const [notificationPrefs, setNotificationPrefs] = useState(getNotificationPrefs());
  const [exposureHistory, setExposureHistory] = useState(getExposureHistory());
  const [alertBanner, setAlertBanner] = useState(null);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const lastAlertedCityRef = useRef(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // 1. Fetch cities on mount
  useEffect(() => {
    getAQICities().then(data => {
      setCities(data);
      // Default to Delhi as active city
      const defaultCity = data.find(c => c.id === 'delhi') || data[0];
      setSelectedCity(defaultCity);
    });
  }, []);

  // 2. Handle click outside dropdown to close it
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      if (favoritesRef.current && !favoritesRef.current.contains(event.target)) {
        setShowFavorites(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 3. Update search suggestions dynamically
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    
    const query = normalizeSearchQuery(searchQuery);
    
    const filtered = cities.filter(city => {
      // Direct English match
      if (normalizeSearchQuery(city.name).includes(query) || normalizeSearchQuery(city.state).includes(query)) return true;
      
      // Reverse lookup match (aliases & translations)
      for (const [alias, canonical] of Object.entries(searchAliases)) {
        if (normalizeSearchQuery(alias).includes(query)) {
          if (city.name === canonical || city.state === canonical) {
            return true;
          }
        }
      }
      return false;
    });
    setSearchResults(filtered);
  }, [searchQuery, cities]);

  // 4. Handle selecting a city from search
  const handleSelectSearchResult = (city) => {
    setSelectedCity(city);
    setSearchQuery('');
    setShowDropdown(false);
    
    // Add to search history list (limit to 5 items)
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item.toLowerCase() !== city.name.toLowerCase());
      return [city.name, ...filtered].slice(0, 5);
    });

    // DB Logger placeholder call
    logSearchQuery(city.name);
  };

  // 5. Submit search on Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      handleSelectSearchResult(searchResults[0]);
    }
  };

  // 6. Log personal exposure whenever the viewed city changes, and raise a
  // threshold-breach alert if it exceeds the user's personalized setting.
  useEffect(() => {
    if (!selectedCity) return;
    addRecentlyViewed(selectedCity.name);
    logExposure(selectedCity);
    setExposureHistory(getExposureHistory());

    if (selectedCity.aqi >= healthProfile.alertThreshold && lastAlertedCityRef.current !== selectedCity.id) {
      lastAlertedCityRef.current = selectedCity.id;
      setAlertBanner({
        cityName: selectedCity.name,
        aqi: selectedCity.aqi,
        level: getAQILevel(selectedCity.aqi)
      });
      if (notificationPrefs.pushEnabled && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        new Notification(t('alert.highAqiTitle', { defaultValue: 'High AQI in ' }) + tLocation(selectedCity.name), {
          body: `AQI is ${selectedCity.aqi}, above your alert threshold of ${healthProfile.alertThreshold}.`,
          icon: '/favicon.svg'
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCity]);

  const handleLocationResolved = ({ nearestCity }) => {
    setUserLocation({ resolved: true });
    if (nearestCity) {
      setSelectedCity(nearestCity);
    }
  };

  const handleSaveProfile = (profile) => {
    setHealthProfile(saveHealthProfile(profile));
  };

  const handleSavePrefs = (prefs) => {
    setNotificationPrefs(saveNotificationPrefs(prefs));
  };

  const handleClearExposure = () => {
    clearExposureHistory();
    setExposureHistory([]);
  };

  return (
    <div className="dashboard-container">
      {/* Header Panel */}
      <Header
        user={user}
        onLogout={logout}
        activeView={activeView}
        onChangeView={setActiveView}
        selectedCity={selectedCity}
      />

      {/* Threshold-breach alert toast */}
      {alertBanner && (
        <div className="alert-toast-banner glass-card" style={{ borderColor: alertBanner.level.color }}>
          <AlertTriangle size={16} style={{ color: alertBanner.level.color }} />
          <span>
            <strong>{tLocation(alertBanner.cityName)}</strong> {t('alert.highAqiBody', { aqi: alertBanner.aqi, threshold: healthProfile.alertThreshold })} ({t(alertBanner.level.label)})
          </span>
          <button onClick={() => setAlertBanner(null)} aria-label={t('alert.dismiss')}>
            <X size={15} />
          </button>
        </div>
      )}

      {/* Global Offline Banner */}
      {!isOnline && (
        <div className="alert-toast-banner glass-card" style={{ borderColor: 'var(--text-muted)', backgroundColor: 'var(--bg-secondary)', marginBottom: '16px' }}>
          <AlertTriangle size={16} style={{ color: 'var(--text-muted)' }} />
          <span style={{ fontSize: '0.85rem' }}>
            <strong>You're offline.</strong> Previously loaded content is available. Live AQI and Weather data require an internet connection.
          </span>
        </div>
      )}

      {/* PWA Auto Update Prompt */}
      <ReloadPrompt />
      <Snackbar 
        open={toast.open} 
        autoHideDuration={3000} 
        onClose={closeToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ zIndex: 9999 }}
      >
        <Alert onClose={closeToast} severity={toast.severity} variant="filled" sx={{ width: '100%', borderRadius: '12px' }}>
          {toast.message}
        </Alert>
      </Snackbar>

      {/* Geolocation consent banner */}
      {!userLocation && activeView === 'dashboard' && cities.length > 0 && (
        <LocationConsent cities={cities} onLocationResolved={handleLocationResolved} />
      )}

      {activeView === 'forecast' && (
        <main className="single-view-panel">
          <ForecastPanel city={selectedCity} />
        </main>
      )}

      {activeView === 'route' && (
        <main className="single-view-panel">
          <RoutePlanner cities={cities} />
        </main>
      )}

      {activeView === 'history' && (
        <main className="single-view-panel">
          <ExposureHistory history={exposureHistory} onClear={handleClearExposure} />
        </main>
      )}

      {activeView === 'alerts' && (
        <main className="single-view-panel">
          <AlertsSettings
            profile={healthProfile}
            onSaveProfile={handleSaveProfile}
            prefs={notificationPrefs}
            onSavePrefs={handleSavePrefs}
          />
        </main>
      )}

      {/* Main Content Dashboard Grid */}
      {activeView === 'dashboard' && (
      <main className="dashboard-grid">
        {/* Left Column: Sidebars and Details */}
        <section className="sidebar-panel">
          
          {/* Main Title Headings */}
          <div className="headline-section">
            <h1 className="main-title">
              {t('dashboard.mainTitle')} <span className="main-title-fade">{t('dashboard.index')}</span>
            </h1>
            <div className="meta-row">
              <span className="date-time-label">
                <Calendar size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                19/07/2026 10:22 | {t('dashboard.localTime')}
              </span>
              <span className="country-indicator">
                {t('dashboard.local')} <span style={{ color: 'var(--text-muted)' }}>→</span>
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg" 
                  alt="IND" 
                  className="flag-icon"
                />
                IND
              </span>
            </div>
          </div>

          {/* City Selector (Coordinates list and quick navigation) */}
          <CitySelector 
            cities={cities} 
            selectedCity={selectedCity} 
            onSelectCity={setSelectedCity} 
          />

          {/* Main Metrics Card */}
          <MainStats city={selectedCity} />

          {/* Risk Gauge Card */}
          <RiskCard city={selectedCity} />

          {/* Social Share & Brand Footer */}
          <div className="footer-row glass-card" style={{ padding: '12px 20px', borderRadius: '14px' }}>
            <span className="share-label">{t('footer.share')}</span>
            <div className="share-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="share-icon-btn" title="Share on Facebook">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="share-icon-btn" title="Share on X">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="share-icon-btn" title="Share on WhatsApp">
                <MessageCircle size={16} />
              </a>
            </div>
            <span className="copyright-label">{t('footer.copyright')}</span>
          </div>

        </section>

        {/* Right Column: Active Interactive Map Layer */}
        <section className="map-panel">
          
          {/* Map Top Searching Controls */}
          <div className="map-search-bar-row" ref={dropdownRef}>
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                className="search-input"
                placeholder={t('search.placeholder')}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => setShowDropdown(true)}
                onKeyDown={handleKeyDown}
              />

              {/* Suggestions Dropdown */}
              {showDropdown && (searchQuery.trim() !== '' || searchHistory.length > 0) && (
                <div className="search-results-dropdown glass-card">
                  {searchResults.length > 0 ? (
                    searchResults.map(city => {
                      const aqiInfo = getAQILevel(city.aqi);
                      return (
                        <div
                          key={city.id}
                          className="search-result-item"
                          onClick={() => handleSelectSearchResult(city)}
                        >
                          <div className="flex items-center">
                            <span className="city-name">{tLocation(city.name)}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '6px' }}>
                              ({tLocation(city.state)})
                            </span>
                            <FavoriteButton cityName={city.name} className="ml-2" size={16} />
                          </div>
                          <span 
                            className="aqi-dot-badge" 
                            style={{ backgroundColor: `${aqiInfo.color}15`, color: aqiInfo.color, border: `1px solid ${aqiInfo.color}` }}
                          >
                            AQI {city.aqi}
                          </span>
                        </div>
                      );
                    })
                  ) : searchQuery.trim() !== '' ? (
                    <div style={{ padding: '12px 16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {t('search.noResults')} "{searchQuery}"
                    </div>
                  ) : (
                    // Show Search History if query is empty
                    <div>
                      <div style={{ padding: '8px 16px 4px 16px', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                        {t('search.recent')}
                      </div>
                      {searchHistory.map((historyName, idx) => {
                        const matchedCity = cities.find(c => c.name.toLowerCase() === historyName.toLowerCase());
                        return (
                          <div
                            key={idx}
                            className="search-result-item"
                            onClick={() => matchedCity && handleSelectSearchResult(matchedCity)}
                          >
                            <span style={{ color: 'var(--text-secondary)' }}>{tLocation(historyName)}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{t('search.history')}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Favorites & Stats */}
            <div className="flex items-center gap-3 relative" ref={favoritesRef}>
              <div className="search-history-label hidden md:flex">
                <span>{t('search.cities')}</span>
                <strong style={{ color: 'var(--accent)' }}>{cities.length} {t('search.active')}</strong>
              </div>
              
              <button 
                onClick={() => setShowFavorites(!showFavorites)}
                className="flex items-center gap-2 bg-white dark:bg-[#1f2937] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-semibold text-slate-700 dark:text-slate-300"
              >
                <Bookmark size={16} className={favorites.length > 0 ? "fill-blue-500 text-blue-500" : "text-slate-400"} />
                <span className="hidden sm:inline">{t('favorites.title', 'Favorites')}</span> 
                {favorites.length > 0 && <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 px-1.5 rounded-md text-xs">{favorites.length}</span>}
              </button>
              
              <AnimatePresence>
                {showFavorites && (
                  <FavoritesPopover 
                    favorites={favorites}
                    recentlyViewed={recentlyViewed}
                    cities={cities}
                    onSelectCity={(city) => {
                      setSelectedCity(city);
                      setShowFavorites(false);
                    }}
                    onClose={() => setShowFavorites(false)}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Quick Favorite Chips */}
          {favorites.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mt-3 custom-scrollbar hide-scroll-mobile px-2">
              {favorites.map(favName => {
                const favCity = cities.find(c => c.name.toLowerCase() === favName.toLowerCase());
                if (!favCity) return null;
                return (
                  <button
                    key={favName}
                    onClick={() => setSelectedCity(favCity)}
                    className="flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full bg-white/80 dark:bg-[#1f2937]/80 backdrop-blur border border-slate-200 dark:border-slate-700 shadow-sm hover:scale-105 transition-transform text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    <span className="text-yellow-400">⭐</span> {tLocation(favCity.name)}
                  </button>
                );
              })}
            </div>
          )}

          {/* Leaflet Interactive Map View */}
          <MapView 
            cities={cities} 
            selectedCity={selectedCity} 
            onSelectCity={setSelectedCity} 
          />

        </section>
      </main>
      )}
    </div>
  );
}
