import React, { useState } from 'react';
import { ShieldPlus, BellRing, Check, Bell, BellOff } from 'lucide-react';
import Tooltip from './Tooltip';
import { useTranslation } from 'react-i18next';

const CONDITIONS = [
  { id: 'asthma', label: 'Asthma / respiratory condition' },
  { id: 'heart', label: 'Heart or cardiovascular condition' },
  { id: 'elderly', label: 'Elderly (65+)' },
  { id: 'child', label: 'Young child in household' },
  { id: 'pregnant', label: 'Pregnant' }
];

/**
 * Weeks 1-2: "Design user profile management with health sensitivity
 * settings... that personalize alert thresholds."
 * Weeks 5-6: "Develop a Firebase Cloud Messaging push notification engine...
 * Implement notification preference management."
 */
export default function AlertsSettings({ profile, onSaveProfile, prefs, onSavePrefs }) {
  const { t } = useTranslation();
  const [conditions, setConditions] = useState(profile.conditions || []);
  const [ageGroup, setAgeGroup] = useState(profile.ageGroup || 'adult');
  const [threshold, setThreshold] = useState(profile.alertThreshold || 150);
  const [pushEnabled, setPushEnabled] = useState(prefs.pushEnabled);
  const [emailEnabled, setEmailEnabled] = useState(prefs.emailEnabled);
  const [thresholdBreachOnly, setThresholdBreachOnly] = useState(prefs.thresholdBreachOnly);
  const [saved, setSaved] = useState(false);
  const [permissionState, setPermissionState] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );

  const toggleCondition = (id) => {
    setConditions((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };

  const handleEnablePush = async () => {
    if (typeof Notification === 'undefined') {
      setPermissionState('unsupported');
      return;
    }
    const permission = await Notification.requestPermission();
    setPermissionState(permission);
    if (permission === 'granted') {
      setPushEnabled(true);
      new Notification('AirIndx India', {
        body: "Push alerts are on. We'll notify you when AQI crosses your threshold.",
        icon: '/favicon.svg'
      });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile({ conditions, ageGroup, alertThreshold: threshold });
    onSavePrefs({ pushEnabled, emailEnabled, thresholdBreachOnly });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="alerts-settings-grid">
      <form className="settings-card glass-card" onSubmit={handleSave}>
        <div className="card-header">
          <div>
            <span className="card-tag">
              <ShieldPlus size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
              {t('profile.healthTitle', 'Health Profile')}
              <Tooltip text={t('profile.healthTooltip', 'These settings personalize when and how urgently we warn you — sensitive groups get alerted at lower AQI thresholds.')} />
            </span>
            <h3 className="city-title" style={{ fontSize: '1.05rem', margin: 0 }}>{t('profile.sensitivity', 'Your Sensitivity Settings')}</h3>
          </div>
        </div>

        <div className="settings-field-group">
          <label className="settings-label">{t('profile.ageGroup', 'Age group')}</label>
          <div className="settings-pill-row">
            {['child', 'adult', 'elderly'].map((g) => (
              <button
                type="button"
                key={g}
                className={`settings-pill ${ageGroup === g ? 'active' : ''}`}
                onClick={() => setAgeGroup(g)}
              >
                {g === 'child' ? t('profile.child', 'Child') : g === 'adult' ? t('profile.adult', 'Adult') : t('profile.elderly', 'Elderly')}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-field-group">
          <label className="settings-label">{t('profile.conditions', 'Health conditions')}</label>
          <div className="settings-checkbox-list">
            {CONDITIONS.map((c) => (
              <label key={c.id} className="settings-checkbox-row">
                <input
                  type="checkbox"
                  checked={conditions.includes(c.id)}
                  onChange={() => toggleCondition(c.id)}
                />
                <span className="checkbox-custom"></span>
                <span>{t('profile.conditionsList.' + c.id, c.label)}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="settings-field-group">
          <label className="settings-label">
            {t('profile.alertExceeds', 'Alert me when AQI exceeds:')} <strong>{threshold}</strong>
          </label>
          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="settings-slider"
          />
          <div className="settings-slider-scale">
            <span>{t('profile.cautious', '50 (Cautious)')}</span>
            <span>{t('profile.extreme', '300 (Only extreme)')}</span>
          </div>
        </div>

        <button type="submit" className="btn-settings-save">
          {saved ? <Check size={15} /> : null}
          {saved ? t('buttons.saved', 'Saved') : t('profile.saveProfile', 'Save Profile & Alert Settings')}
        </button>
      </form>

      <div className="settings-card glass-card">
        <div className="card-header">
          <div>
            <span className="card-tag">
              <BellRing size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
              {t('profile.notifTitle', 'Notification Preferences')}
              <Tooltip text={t('profile.notifTooltip', 'Push notifications use your browser\'s native alert permission. Threshold-breach alerts fire only when AQI crosses the level you set above.')} />
            </span>
            <h3 className="city-title" style={{ fontSize: '1.05rem', margin: 0 }}>{t('profile.delivery', 'Delivery Channels')}</h3>
          </div>
        </div>

        <div className="notif-channel-row">
          <div className="notif-channel-info">
            {pushEnabled ? <Bell size={16} /> : <BellOff size={16} />}
            <div>
              <strong>{t('profile.pushEnabled', 'Browser push notifications')}</strong>
              <p>
                {permissionState === 'granted'
                  ? t('profile.pushGranted', 'Enabled for this browser.')
                  : permissionState === 'denied'
                  ? t('profile.pushDenied', 'Blocked — re-enable in your browser site settings.')
                  : permissionState === 'unsupported'
                  ? t('profile.pushUnsupported', 'Not supported in this browser.')
                  : t('profile.pushDefault', 'Not yet enabled.')}
              </p>
            </div>
          </div>
          {permissionState !== 'granted' && permissionState !== 'unsupported' && (
            <button type="button" className="btn-enable-push" onClick={handleEnablePush}>
              {t('buttons.enable', 'Enable')}
            </button>
          )}
        </div>

        <label className="settings-toggle-row">
          <span>{t('profile.email', 'Email summaries')}</span>
          <input
            type="checkbox"
            checked={emailEnabled}
            onChange={(e) => setEmailEnabled(e.target.checked)}
          />
          <span className="toggle-switch"></span>
        </label>

        <label className="settings-toggle-row">
          <span>{t('profile.breachOnly', 'Only alert on threshold breach (vs. every update)')}</span>
          <input
            type="checkbox"
            checked={thresholdBreachOnly}
            onChange={(e) => setThresholdBreachOnly(e.target.checked)}
          />
          <span className="toggle-switch"></span>
        </label>
      </div>
    </div>
  );
}
