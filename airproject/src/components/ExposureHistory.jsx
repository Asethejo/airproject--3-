import React from 'react';
import { History, Trash2 } from 'lucide-react';
import { getAQILevel } from '../services/api';
import Tooltip from './Tooltip';
import { useTranslation } from 'react-i18next';
import { useLocationTranslation } from '../hooks/useLocationTranslation';

/**
 * Weeks 5-6 requirement: "Implement a personal exposure history feature."
 * Every city the user views gets logged (see App.jsx effect), building a
 * timeline of the air quality they were personally exposed to.
 */
export default function ExposureHistory({ history, onClear }) {
  const { t } = useTranslation();
  const { tLocation } = useLocationTranslation();
  return (
    <div className="exposure-history-card glass-card">
      <div className="card-header">
        <div>
          <span className="card-tag">
            <History size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {t('history.title', 'Personal Exposure History')}
            <Tooltip text={t('history.tooltip', 'A running log of the AQI in every city you\'ve viewed, timestamped, so you can see your own pollution exposure trend over time.')} />
          </span>
          <h3 className="city-title" style={{ fontSize: '1.05rem', margin: 0 }}>{t('history.timeline', 'Your Exposure Timeline')}</h3>
        </div>
        {history.length > 0 && (
          <button className="btn-clear-history" onClick={onClear} title={t('buttons.clearHistory', 'Clear history')}>
            <Trash2 size={13} /> {t('buttons.clear', 'Clear')}
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-state" style={{ padding: '24px 0' }}>
          <p>{t('history.empty', 'No exposure logged yet — browse cities on the dashboard and they\'ll show up here.')}</p>
        </div>
      ) : (
        <div className="exposure-list">
          {history.map((entry, idx) => {
            const level = getAQILevel(entry.aqi);
            const date = new Date(entry.timestamp);
            return (
              <div className="exposure-entry" key={idx}>
                <span className="exposure-dot" style={{ backgroundColor: level.color }} />
                <div className="exposure-entry-main">
                  <strong>{tLocation(entry.cityName)}</strong>
                  <span className="exposure-entry-time">
                    {date.toLocaleDateString('en-IN')} · {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <span className="exposure-entry-aqi" style={{ color: level.color }}>
                  {entry.aqi} {t('mainStats.aqi', 'AQI')}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
