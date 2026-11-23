import React from 'react';
import { getAQILevel } from '../services/api';
import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocationTranslation } from '../hooks/useLocationTranslation';

export default function CitySelector({ cities, selectedCity, onSelectCity }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  return (
    <div className="city-selector-card glass-card">
      <div className="card-header" style={{ marginBottom: '8px' }}>
        <div>
          <span className="card-tag">{t('citySelector.directory', 'Interactive Directory')}</span>
          <h3 className="city-title" style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
            <MapPin size={16} className="text-muted" style={{ color: 'var(--accent)' }} />
            <span>{t('citySelector.explore', 'Explore City Coordinates')}</span>
          </h3>
        </div>
      </div>

      <div className="city-list-container">
        {cities.map((city) => {
          const aqiInfo = getAQILevel(city.aqi);
          const isActive = selectedCity && selectedCity.id === city.id;

          return (
            <div
              key={city.id}
              className={`city-select-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCity(city)}
            >
              <div className="city-select-info">
                <div className="city-select-name">
                  {tLocation(city.name)}
                  <span className="city-select-state"> ({tLocation(city.state)})</span>
                </div>
                <div className="city-select-coords">
                  {t('citySelector.lat', 'Lat')}: {city.lat.toFixed(4)} | {t('citySelector.lng', 'Lng')}: {city.lng.toFixed(4)}
                </div>
              </div>
              
              <div className="city-select-aqi-indicator">
                <span className="city-select-aqi-val" style={{ color: aqiInfo.color }}>
                  {t('mainStats.aqi')} {city.aqi}
                </span>
                <span 
                  className="city-select-dot" 
                  style={{ 
                    backgroundColor: aqiInfo.color,
                    boxShadow: isActive ? `0 0 8px ${aqiInfo.color}` : 'none'
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
