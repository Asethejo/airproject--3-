import React from 'react';
import { getAQILevel } from '../services/api';
import { Wind, Compass } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocationTranslation } from '../hooks/useLocationTranslation';
import FavoriteButton from './dashboard/FavoriteButton';

export default function MainStats({ city }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  if (!city) {
    return (
      <div className="main-stats-card glass-card empty-state">
        <p>{t('mainStats.emptyState')}</p>
      </div>
    );
  }

  const aqiInfo = getAQILevel(city.aqi);
  const pollutantsList = [
    { label: 'PM2.5', value: city.pollutants.pm25, unit: 'µg/m³' },
    { label: 'PM10', value: city.pollutants.pm10, unit: 'µg/m³' },
    { label: 'CO', value: city.pollutants.co, unit: 'mg/m³' },
    { label: 'NO₂', value: city.pollutants.no2, unit: 'µg/m³' },
    { label: 'SO₂', value: city.pollutants.so2, unit: 'µg/m³' },
    { label: 'O₃', value: city.pollutants.o3, unit: 'µg/m³' }
  ];

  // Render SVG Sparkline
  const historical = city.historical || [50, 60, 55, 70, 65, 80, city.aqi];
  const maxVal = Math.max(...historical, 100);
  const minVal = Math.min(...historical, 0);
  const range = maxVal - minVal || 1;
  const width = 280;
  const height = 45;
  const padding = 5;
  
  const points = historical.map((val, index) => {
    const x = padding + (index * (width - 2 * padding)) / (historical.length - 1);
    const y = height - padding - ((val - minVal) / range) * (height - 2 * padding);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="main-stats-card glass-card">
      <div className="card-header">
        <div>
          <span className="card-tag">{t('mainStats.cardTag')}</span>
          <div className="flex items-center gap-2">
            <h2 className="city-title m-0">{tLocation(city.name)}</h2>
            <FavoriteButton cityName={city.name} size={22} className="-mt-1" />
          </div>
          <span className="state-subtitle">{tLocation(city.state)}, India</span>
        </div>
        <div className="aqi-badge-status" style={{ backgroundColor: `${aqiInfo.color}15`, border: `1px solid ${aqiInfo.color}` }}>
          <span className="dot" style={{ backgroundColor: aqiInfo.color }}></span>
          <span style={{ color: aqiInfo.color }}>{t(aqiInfo.label)}</span>
        </div>
      </div>

      <div className="aqi-main-display">
        <div className="aqi-circle" style={{ '--aqi-color': aqiInfo.color }}>
          <span className="aqi-value">{city.aqi}</span>
          <span className="aqi-label">{t('mainStats.aqi')}</span>
        </div>
        <div className="aqi-quick-info">
          <div className="quick-item">
            <span className="label">{t('mainStats.dominant')}</span>
            <span className="val">{city.dominantPollutant}</span>
          </div>
          <div className="quick-divider"></div>
          <div className="quick-item">
            <span className="label">{t('mainStats.temp')}</span>
            <span className="val">{city.weather.temp}°C</span>
          </div>
          <div className="quick-divider"></div>
          <div className="quick-item">
            <span className="label">{t('mainStats.humidity')}</span>
            <span className="val">{city.weather.humidity}%</span>
          </div>
        </div>
      </div>

      {/* Grid of Pollutants */}
      <div className="pollutants-grid">
        {pollutantsList.map((item, idx) => (
          <div className="pollutant-cell" key={idx}>
            <span className="p-label">{item.label}</span>
            <span className="p-val">{item.value}</span>
            <span className="p-unit">{item.unit}</span>
          </div>
        ))}
      </div>

      {/* Weather details and Wind */}
      <div className="weather-wind-row">
        <div className="wind-detail">
          <Wind size={16} className="text-muted" />
          <span className="label">{t('mainStats.windSpeed')}:</span>
          <span className="value">{city.weather.windSpeed} km/h</span>
        </div>
        <div className="wind-detail">
          <Compass size={16} className="text-muted" />
          <span className="label">{t('mainStats.flow')}:</span>
          <span className="value">North-East</span>
        </div>
      </div>

      {/* 7-Day Sparkline Trend */}
      <div className="historical-trend-box">
        <div className="trend-header">
          <span className="trend-title">{t('mainStats.trendTitle')}</span>
          <span className="trend-range">{t('mainStats.min')}: {minVal} | {t('mainStats.max')}: {maxVal}</span>
        </div>
        <div className="sparkline-wrapper">
          <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="sparkline-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={aqiInfo.color} stopOpacity="0.4" />
                <stop offset="100%" stopColor={aqiInfo.color} stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Sparkline Area */}
            <path
              d={`M ${padding},${height} L ${points} L ${width - padding},${height} Z`}
              fill="url(#sparkline-grad)"
            />
            {/* Sparkline Line */}
            <polyline
              fill="none"
              stroke={aqiInfo.color}
              strokeWidth="2.5"
              points={points}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Glowing dots for endpoints */}
            <circle
              cx={padding + ((historical.length - 1) * (width - 2 * padding)) / (historical.length - 1)}
              cy={height - padding - ((historical[historical.length - 1] - minVal) / range) * (height - 2 * padding)}
              r="4"
              fill={aqiInfo.color}
              className="glow-dot"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
