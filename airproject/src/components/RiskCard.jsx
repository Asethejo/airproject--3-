import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Heart, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function RiskCard({ city }) {
  const { t } = useTranslation();
  const [showDetails, setShowDetails] = useState(false);

  if (!city) return null;

  const riskVal = city.riskPercent || 35;
  const riskText = city.riskText || 'Moderate risk due to weather conditions';

  // SVG circular properties
  const radius = 35;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (riskVal / 100) * circumference;

  // Determine risk level category & color
  let riskColor = '#10b981'; // Green
  let riskLabel = t('risk.low', 'Low');
  let RiskIcon = ShieldCheck;

  if (riskVal > 60) {
    riskColor = '#ef4444'; // Red
    riskLabel = t('risk.high', 'High');
    RiskIcon = AlertTriangle;
  } else if (riskVal > 30) {
    riskColor = '#f97316'; // Orange
    riskLabel = t('risk.moderate', 'Moderate');
    RiskIcon = Heart;
  }

  const recommendations = [
    { text: t('risk.rec1', 'Wear N95/N99 respirator masks when stepping outdoors.'), critical: riskVal > 60 },
    { text: t('risk.rec2', 'Keep windows and doors closed to avoid drafts of outdoor dust.'), critical: riskVal > 40 },
    { text: t('risk.rec3', 'Run indoor HEPA air purifiers to filter fine particles.'), critical: riskVal > 30 },
    { text: t('risk.rec4', 'Sensitive groups should avoid prolonged outdoor activities.'), critical: riskVal > 30 },
    { text: t('risk.rec5', 'It is safe to exercise outdoors and ventilate rooms.'), critical: riskVal <= 30 }
  ];

  return (
    <div className="risk-card glass-card">
      <div className="card-header">
        <span className="card-tag">{t('risk.title')}</span>
        <button className={`btn-details ${showDetails ? 'active' : ''}`} onClick={() => setShowDetails(!showDetails)}>
          {t('buttons.details', 'Details')}
        </button>
      </div>

      <div className="risk-content">
        <div className="risk-gauge-container">
          <svg height={radius * 2} width={radius * 2} className="risk-svg">
            <circle
              stroke="var(--overlay-border)"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            <circle
              stroke={riskColor}
              fill="transparent"
              strokeWidth={stroke}
              strokeDasharray={circumference + ' ' + circumference}
              style={{ strokeDashoffset }}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              strokeLinecap="round"
              className="risk-progress-circle"
            />
          </svg>
          <div className="risk-gauge-value" style={{ color: riskColor }}>
            {riskVal}%
          </div>
        </div>

        <div className="risk-details-text">
          <div className="risk-category" style={{ color: riskColor }}>
            <RiskIcon size={14} className="risk-icon" />
            <span>{riskLabel} {t('risk.healthRisk', 'Health Risk')}</span>
          </div>
          <p className="risk-desc">{riskText}</p>
        </div>
      </div>

      {showDetails && (
        <div className="risk-expandable-panel">
          <div className="panel-divider"></div>
          <h4 className="panel-title">
            <Info size={13} />
            <span>{t('risk.guidance')}</span>
          </h4>
          <ul className="recommendations-list">
            {recommendations.map((rec, idx) => {
              if (rec.critical || (riskVal <= 30 && !rec.critical && idx === 4)) {
                return (
                  <li key={idx} className={rec.critical ? 'crit' : ''}>
                    <span className="bullet"></span>
                    <span>{rec.text}</span>
                  </li>
                );
              }
              if (!rec.critical && riskVal > 30 && idx < 4) {
                return (
                  <li key={idx}>
                    <span className="bullet"></span>
                    <span>{rec.text}</span>
                  </li>
                );
              }
              return null;
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
