import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Bookmark, MapPin, X, Sun, CloudRain, Wind, Compass } from 'lucide-react';
import { useLocationTranslation } from '../../hooks/useLocationTranslation';
import { getAQILevel } from '../../services/api';
import FavoriteButton from './FavoriteButton';

export default function FavoritesPopover({ 
  favorites, 
  recentlyViewed, 
  cities, 
  onSelectCity, 
  onClose 
}) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();

  const getCityData = (cityName) => {
    return cities.find(c => c.name.toLowerCase() === cityName.toLowerCase());
  };

  const renderCityCard = (cityName, isRecent = false) => {
    const city = getCityData(cityName);
    if (!city) return null;
    const aqiInfo = getAQILevel(city.aqi);

    return (
      <motion.div
        key={cityName}
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        onClick={() => {
          onSelectCity(city);
          onClose();
        }}
        className="flex items-center justify-between p-3 mb-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-[#1f2937] dark:hover:bg-[#374151] border border-slate-200 dark:border-slate-700 cursor-pointer transition-colors"
      >
        <div className="flex-1">
          <div className="flex items-center gap-1.5 mb-1">
            <MapPin size={14} className="text-slate-400" />
            <span className="font-bold text-slate-900 dark:text-white text-sm">
              {tLocation(city.name)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({tLocation(city.state)})
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1.5">
            <span 
              className="text-[10px] font-bold px-1.5 py-0.5 rounded"
              style={{ backgroundColor: `${aqiInfo.color}20`, color: aqiInfo.color }}
            >
              AQI {city.aqi} • {t(aqiInfo.label)}
            </span>
            <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              <Sun size={12} className="text-orange-400" /> {city.weather.temp}°C
            </div>
          </div>
        </div>
        
        {!isRecent && (
          <div className="pl-3" onClick={(e) => e.stopPropagation()}>
            <FavoriteButton cityName={city.name} size={18} />
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="absolute top-full mt-2 right-0 w-80 md:w-96 bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 flex flex-col max-h-[80vh]">
      
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-[#1f2937]/50">
        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Bookmark size={18} className="text-blue-500 fill-blue-500" />
          {t('favorites.title', 'Favorite Locations')}
        </h3>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
          <X size={18} />
        </button>
      </div>

      <div className="p-4 overflow-y-auto flex-1 custom-scrollbar">
        <AnimatePresence>
          {favorites.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center py-8"
            >
              <div className="text-4xl mb-3">⭐</div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">
                {t('favorites.empty', 'No Favorite Locations')}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 px-4 mb-4">
                {t('favorites.emptySub', 'Save your frequently monitored cities for quick access.')}
              </p>
              <button 
                onClick={onClose}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-4 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors"
              >
                {t('favorites.browse', 'Browse Cities')}
              </button>
            </motion.div>
          ) : (
            favorites.map(city => renderCityCard(city))
          )}
        </AnimatePresence>

        {recentlyViewed.length > 0 && (
          <div className="mt-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">
              {t('favorites.recentlyViewed', 'Recently Viewed')}
            </h4>
            {recentlyViewed.map(city => renderCityCard(city, true))}
          </div>
        )}
      </div>

    </div>
  );
}
