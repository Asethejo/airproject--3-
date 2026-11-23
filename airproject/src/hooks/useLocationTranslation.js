import { useCallback, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

// Cache for dynamically loaded geo dictionaries
const geoDictionaryCache = {};

export function useLocationTranslation() {
  const { i18n } = useTranslation();
  const [dictionaries, setDictionaries] = useState({});
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const lang = i18n.language || 'en';
    const langPrefix = lang.split('-')[0]; // Handle 'en-US' -> 'en'

    // If already loaded in cache, use it immediately
    if (geoDictionaryCache[langPrefix]) {
      setDictionaries(geoDictionaryCache[langPrefix]);
      setIsReady(true);
      return;
    }

    // Otherwise, lazy load the language bundles
    const loadDictionaries = async () => {
      setIsReady(false);
      try {
        const [states, unionTerritories, cities] = await Promise.all([
          import(`../i18n/geo/${langPrefix}/states.json`).then(m => m.default).catch(() => ({})),
          import(`../i18n/geo/${langPrefix}/unionTerritories.json`).then(m => m.default).catch(() => ({})),
          import(`../i18n/geo/${langPrefix}/cities.json`).then(m => m.default).catch(() => ({}))
        ]);

        const merged = { ...states, ...unionTerritories, ...cities };
        
        geoDictionaryCache[langPrefix] = merged;

        if (isMounted) {
          setDictionaries(merged);
          setIsReady(true);
        }
      } catch (error) {
        console.warn(`Failed to load geo dictionaries for ${langPrefix}`, error);
        if (isMounted) setIsReady(true);
      }
    };

    loadDictionaries();

    return () => {
      isMounted = false;
    };
  }, [i18n.language]);

  /**
   * Translates an English canonical location name to the current language.
   * If not found, gracefully falls back to the original English name.
   */
  const tLocation = useCallback((englishName) => {
    if (!englishName) return '';
    // If dictionary isn't ready yet or translation doesn't exist, return original
    if (!isReady || !dictionaries[englishName]) {
      // Optional dev warning: 
      // if (isReady && process.env.NODE_ENV === 'development') {
      //   console.warn(`Missing geo translation for: ${englishName}`);
      // }
      return englishName; 
    }
    return dictionaries[englishName];
  }, [dictionaries, isReady]);

  return { tLocation, isReady };
}
