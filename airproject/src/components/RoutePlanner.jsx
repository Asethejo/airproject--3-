import React, { useState } from 'react';
import { Navigation2, ArrowRight, Route as RouteIcon, Sparkles, Loader2 } from 'lucide-react';
import { getRouteExposure, getAQILevel } from '../services/api';
import Tooltip from './Tooltip';
import { useTranslation } from 'react-i18next';
import { useLocationTranslation } from '../hooks/useLocationTranslation';

/**
 * Weeks 5-6 requirement:
 * "Build a travel plan input module where users enter source, destination,
 * and travel time... Implement an alternative route suggestion feature
 * proposing lower-pollution options."
 */
export default function RoutePlanner({ cities }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  const [sourceId, setSourceId] = useState('');
  const [destId, setDestId] = useState('');
  const [departTime, setDepartTime] = useState('09:00');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!sourceId || !destId) {
      setError(t('planner.errorBoth', 'Choose both a source and a destination city.'));
      return;
    }
    if (sourceId === destId) {
      setError(t('planner.errorDifferent', 'Source and destination must be different cities.'));
      return;
    }
    const source = cities.find((c) => c.name === sourceId);
    const destination = cities.find((c) => c.name === destId);
    setLoading(true);
    setResult(null);
    const data = await getRouteExposure(source, destination, departTime);
    setResult({ ...data, source, destination });
    setLoading(false);
  };

  return (
    <div className="route-planner glass-card">
      <div className="card-header">
        <div>
          <span className="card-tag">
            <RouteIcon size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {t('planner.title', 'Travel Route Advisory')}
            <Tooltip text={t('planner.tooltip', 'Enter your trip to see the predicted AQI exposure along the way, plus a lower-pollution alternative if one exists.')} />
          </span>
          <h3 className="city-title" style={{ fontSize: '1.05rem', margin: 0 }}>{t('planner.planRoute', 'Plan a Route')}</h3>
        </div>
      </div>

      <form className="route-form" onSubmit={handleSubmit}>
        <div className="route-form-row">
          <div className="route-form-field">
            <label>{t('source', 'Source')}</label>
            <select value={sourceId} onChange={(e) => setSourceId(e.target.value)}>
              <option value="">{t('selectCity', 'Select City...')}</option>
              {cities.map((c) => (
                <option key={c.id} value={c.name}>{tLocation(c.name) || c.name}</option>
              ))}
            </select>
          </div>
          <ArrowRight size={16} className="route-form-arrow" />
          <div className="route-form-field">
            <label>{t('destination', 'Destination')}</label>
            <select value={destId} onChange={(e) => setDestId(e.target.value)}>
              <option value="">{t('selectCity', 'Select City...')}</option>
              {cities.map((c) => (
                <option key={c.id} value={c.name}>{tLocation(c.name) || c.name}</option>
              ))}
            </select>
          </div>
          <div className="route-form-field route-form-field-time">
            <label>{t('departAt', 'Depart at')}</label>
            <input type="time" value={departTime} onChange={(e) => setDepartTime(e.target.value)} />
          </div>
        </div>

        {error && <div className="route-form-error">{error}</div>}

        <button type="submit" className="btn-route-submit" disabled={loading}>
          {loading ? <Loader2 size={15} className="animate-spin-slow" /> : <Navigation2 size={15} />}
          {loading ? t('planner.loading', 'Calculating exposure…') : t('planner.getForecast', 'Get Route AQI Forecast')}
        </button>
      </form>

      {result && (
        <div className="route-results">
          <RouteResultCard
            title={t('planner.fastest', 'Fastest Route')}
            route={result.primaryRoute}
            source={result.source}
            destination={result.destination}
          />
          <RouteResultCard
            title={t('planner.lowPollution', 'Low-Pollution Alternative')}
            route={result.alternativeRoute}
            source={result.source}
            destination={result.destination}
            highlight={result.alternativeRoute.avgAqi < result.primaryRoute.avgAqi}
            icon={<Sparkles size={13} />}
          />
        </div>
      )}
    </div>
  );
}

function RouteResultCard({ title, route, source, destination, highlight, icon }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  const level = getAQILevel(route.avgAqi);
  return (
    <div className={`route-result-card ${highlight ? 'route-result-highlight' : ''}`}>
      <div className="route-result-header">
        <span className="route-result-title">{icon}{title}</span>
        <span className="route-result-aqi-pill" style={{ color: level.color, borderColor: level.color }}>
          {t('planner.avg', 'Avg')} {route.avgAqi} {t('mainStats.aqi', 'AQI')} · {t(level.label)}
        </span>
      </div>
      <div className="route-result-meta">
        <span>{tLocation(source.name)} → {tLocation(destination.name)}</span>
        <span>{route.distanceKm} {t('planner.km', 'km')} · ~{route.durationHrs} {t('planner.hr', 'hr')}</span>
        <span>{t('planner.peakExposure', 'Peak exposure:')} {route.peakAqi} {t('mainStats.aqi', 'AQI')}</span>
      </div>
      <div className="route-waypoint-strip">
        {route.waypoints.map((w, i) => {
          const wLevel = getAQILevel(w.aqi);
          return (
            <div
              key={i}
              className="route-waypoint-dot"
              style={{ backgroundColor: wLevel.color }}
              title={`${t('planner.waypoint', 'Waypoint {{index}}', { index: i + 1 })}: ${w.aqi} ${t('mainStats.aqi', 'AQI')} (${t(wLevel.label)})`}
            />
          );
        })}
      </div>
      {highlight && (
        <p className="route-result-tip">
          {t('planner.recommendation', 'This route trades a bit more distance for meaningfully lower pollution exposure — recommended for sensitive groups.')}
        </p>
      )}
    </div>
  );
}
