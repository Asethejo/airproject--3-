import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

const FAVORITES_KEY = 'airindx_favorites';
const RECENTLY_VIEWED_KEY = 'airindx_recently_viewed';
const MAX_FAVORITES = 10;
const MAX_RECENT = 5;

// Global state to sync across components without context overhead
let globalFavorites = [];
let globalRecentlyViewed = [];
try {
  const parsed = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  globalFavorites = Array.isArray(parsed) ? parsed.filter(item => typeof item === 'string') : [];
} catch (e) { globalFavorites = []; }
try {
  const parsed = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || '[]');
  globalRecentlyViewed = Array.isArray(parsed) ? parsed.filter(item => typeof item === 'string') : [];
} catch (e) { globalRecentlyViewed = []; }
const listeners = new Set();

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

export function useFavorites() {
  const { t } = useTranslation();
  const [favorites, setFavorites] = useState(globalFavorites);
  const [recentlyViewed, setRecentlyViewed] = useState(globalRecentlyViewed);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    const listener = () => {
      setFavorites(globalFavorites);
      setRecentlyViewed(globalRecentlyViewed);
    };
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const closeToast = () => setToast((prev) => ({ ...prev, open: false }));

  const addFavorite = useCallback((cityName) => {
    if (globalFavorites.includes(cityName)) return;
    
    if (globalFavorites.length >= MAX_FAVORITES) {
      showToast(t('favorites.limitReached', 'You can save up to 10 favorite locations.'), 'warning');
      return;
    }

    const newFavs = [...globalFavorites, cityName];
    globalFavorites = newFavs;
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs));
    notifyListeners();
    showToast(t('favorites.added', 'Added to favorites'));
  }, [t]);

  const removeFavorite = useCallback((cityName) => {
    const newFavs = globalFavorites.filter(c => c !== cityName);
    globalFavorites = newFavs;
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs));
    notifyListeners();
    showToast(t('favorites.removed', 'Removed from favorites'), 'info');
  }, [t]);

  const toggleFavorite = useCallback((cityName) => {
    if (globalFavorites.includes(cityName)) {
      removeFavorite(cityName);
    } else {
      addFavorite(cityName);
    }
  }, [addFavorite, removeFavorite]);

  const isFavorite = useCallback((cityName) => {
    return globalFavorites.includes(cityName);
  }, []);

  const addRecentlyViewed = useCallback((cityName) => {
    let newRecent = globalRecentlyViewed.filter(c => c !== cityName);
    newRecent.unshift(cityName);
    if (newRecent.length > MAX_RECENT) {
      newRecent = newRecent.slice(0, MAX_RECENT);
    }
    globalRecentlyViewed = newRecent;
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(newRecent));
    notifyListeners();
  }, []);

  const moveFavoriteToTop = useCallback((cityName) => {
    if (!globalFavorites.includes(cityName)) return;
    const newFavs = [cityName, ...globalFavorites.filter(c => c !== cityName)];
    globalFavorites = newFavs;
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs));
    notifyListeners();
  }, []);

  return {
    favorites,
    recentlyViewed,
    toast,
    closeToast,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    addRecentlyViewed,
    moveFavoriteToTop
  };
}
