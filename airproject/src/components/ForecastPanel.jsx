import React, { useEffect, useState } from 'react';
import { TrendingUp, Loader2 } from 'lucide-react';
import { getAQIForecast, getAQILevel } from '../services/api';
import Tooltip from './Tooltip';
import { useTranslation } from 'react-i18next';
import { useLocationTranslation } from '../hooks/useLocationTranslation';

/**
 * Weeks 3-4 requirement: 1-24 hour ahead AQI predictions with confidence
 * intervals, surfaced from the (mocked) FastAPI prediction service.
 */
export default function ForecastPanel({ city }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeHour, setActiveHour] = useState(null);

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    getAQIForecast(city).then((data) => {
      setForecast(data);
      setLoading(false);
      setActiveHour(null);
    });
  }, [city]);

  if (!city) {
    return (
      <div className="forecast-panel glass-card empty-state">
        <p>{t('forecast.emptyState', 'Select a city to view its 24-hour AQI forecast.')}</p>
      </div>
    );
  }

  if (loading || forecast.length === 0) {
    return (
      <div className="forecast-panel glass-card empty-state">
        <Loader2 size={20} className="animate-spin-slow" />
        <p>{t('forecast.loading', 'Generating predictive forecast...')}</p>
      </div>
    );
  }

  const width = 700;
  const height = 180;
  const padding = 24;
  const maxVal = Math.max(...forecast.map((f) => f.high)) * 1.05;
  const minVal = Math.min(...forecast.map((f) => f.low)) * 0.9;
  const range = maxVal - minVal || 1;

  const xFor = (i) => padding + (i * (width - 2 * padding)) / (forecast.length - 1);
  const yFor = (val) => height - padding - ((val - minVal) / range) * (height - 2 * padding);

  const linePoints = forecast.map((f, i) => `${xFor(i)},${yFor(f.predictedAqi)}`).join(' ');
  const bandTop = forecast.map((f, i) => `${xFor(i)},${yFor(f.high)}`).join(' L ');
  const bandBottomRev = forecast
    .slice()
    .reverse()
    .map((f) => forecast.indexOf(f))
    .map((i) => `${xFor(i)},${yFor(forecast[i].low)}`)
    .join(' L ');

  const shown = activeHour !== null ? forecast[activeHour] : forecast[0];
  const shownLevel = getAQILevel(shown.predictedAqi);
  const peak = forecast.reduce((a, b) => (b.predictedAqi > a.predictedAqi ? b : a));
  const peakLevel = getAQILevel(peak.predictedAqi);

  return (
    <div className="forecast-panel glass-card">
      <div className="card-header">
        <div>
          <span className="card-tag">
            <TrendingUp size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {t('forecast.title', 'Predictive Forecast')}
            <Tooltip text={t('forecast.tooltip', 'Model-predicted AQI for the next 24 hours, combining historical trends, weather, and traffic correlation. Shaded band is the confidence interval.')} />
          </span>
          <h3 className="city-title" style={{ fontSize: '1.05rem', margin: 0 }}>
            {tLocation(city.name)} — {t('forecast.next24', 'Next 24 Hours')}
          </h3>
        </div>
        <div className="forecast-peak-badge" style={{ color: peakLevel.color, borderColor: peakLevel.color }}>
          {t('forecast.peak', 'Peak in {{hour}}h: {{aqi}} AQI', { hour: peak.hour, aqi: peak.predictedAqi })}
        </div>
      </div>

      <div className="forecast-hover-readout">
        <span className="forecast-hour-label">
          {activeHour !== null ? t('forecast.inHour', 'In {{hour}}h', { hour: forecast[activeHour].hour }) : t('forecast.nextHour', 'Next hour')}
        </span>
        <span className="forecast-hover-aqi" style={{ color: shownLevel.color }}>
          {shown.predictedAqi} {t('mainStats.aqi', 'AQI')}
        </span>
        <span className="forecast-hover-range">
          {t('forecast.range', 'Range')} {shown.low}–{shown.high} · {t(shownLevel.label)}
        </span>
      </div>

      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="forecast-svg"
        onMouseLeave={() => setActiveHour(null)}
      >
        <path
          d={`M ${bandTop} L ${bandBottomRev} Z`}
          fill="var(--overlay-bg)"
        />
        <polyline
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={linePoints}
        />
        {forecast.map((f, i) => (
          <g key={f.hour}>
            <rect
              x={xFor(i) - (width / forecast.length) / 2}
              y={0}
              width={width / forecast.length}
              height={height}
              fill="transparent"
              onMouseEnter={() => setActiveHour(i)}
            />
            {(i % 4 === 0 || i === forecast.length - 1) && (
              <circle
                cx={xFor(i)}
                cy={yFor(f.predictedAqi)}
                r={activeHour === i ? 4.5 : 2.5}
                fill="var(--accent)"
              />
            )}
          </g>
        ))}
      </svg>

      <div className="forecast-axis-labels">
        {forecast
          .filter((_, i) => i % 4 === 0 || i === forecast.length - 1)
          .map((f) => (
            <span key={f.hour}>+{f.hour}{t('forecast.h', 'h')}</span>
          ))}
      </div>
    </div>
  );
}
