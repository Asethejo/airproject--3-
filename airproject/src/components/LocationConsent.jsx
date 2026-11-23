import React, { useState } from 'react';
import { MapPinned, X, LocateFixed } from 'lucide-react';
import { findNearestCity } from '../services/api';
import { useTranslation } from 'react-i18next';

/**
 * Weeks 1-2 requirement: "Integrate GPS/location APIs (browser Geolocation
 * API...) for real-time user location capture with user consent workflows."
 *
 * Shows a dismissible banner asking permission, then uses the browser
 * Geolocation API and maps the coordinates to the nearest monitored city.
 */
export default function LocationConsent({ cities, onLocationResolved }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState('idle'); // idle | requesting | granted | denied | unsupported | dismissed
  const [error, setError] = useState('');

  if (status === 'dismissed' || status === 'granted') return null;

  const handleAllow = () => {
    if (!navigator.geolocation) {
      setStatus('unsupported');
      return;
    }
    setStatus('requesting');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const result = findNearestCity(cities, latitude, longitude);
        setStatus('granted');
        onLocationResolved({
          lat: latitude,
          lng: longitude,
          nearestCity: result?.city || null,
          distanceKm: result?.distanceKm ?? null
        });
      },
      (err) => {
        setStatus('denied');
        setError(err.message || 'Location permission was denied.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <div className="location-consent-banner glass-card">
      <div className="location-consent-icon">
        <MapPinned size={18} />
      </div>
      <div className="location-consent-text">
        <strong>{t('location.title', 'Use your live location?')}</strong>
        <p>
          {status === 'denied'
            ? error || t('location.denied', 'Location access was denied. You can still browse cities manually.')
            : status === 'unsupported'
            ? t('location.unsupported', "Your browser doesn't support location access — pick a city manually instead.")
            : t('location.prompt', 'Share your GPS location to see real-time AQI and personalized health alerts for exactly where you are.')}
        </p>
      </div>
      <div className="location-consent-actions">
        {status !== 'denied' && status !== 'unsupported' && (
          <button
            className="btn-location-allow"
            onClick={handleAllow}
            disabled={status === 'requesting'}
          >
            <LocateFixed size={14} />
            {status === 'requesting' ? t('location.locating', 'Locating…') : t('location.allow', 'Allow Location')}
          </button>
        )}
        <button
          className="btn-location-dismiss"
          onClick={() => setStatus('dismissed')}
          aria-label={t('buttons.dismiss', 'Dismiss')}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
