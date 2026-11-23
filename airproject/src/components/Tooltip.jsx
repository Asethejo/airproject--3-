import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Small inline "?" affordance that reveals a short help string on
 * hover/focus/tap. Used across the new modules to satisfy the
 * "contextual help tooltips" requirement from the project spec.
 */
export default function Tooltip({ text, children }) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="ai-tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children ? (
        <span
          tabIndex={0}
          className="ai-tooltip-trigger-custom"
          onClick={() => setVisible((v) => !v)}
        >
          {children}
        </span>
      ) : (
        <button
          type="button"
          className="ai-tooltip-trigger"
          aria-label={t('buttons.help', 'Help')}
          onClick={() => setVisible((v) => !v)}
        >
          <HelpCircle size={13} />
        </button>
      )}
      {visible && <span className="ai-tooltip-bubble">{text}</span>}
    </span>
  );
}
