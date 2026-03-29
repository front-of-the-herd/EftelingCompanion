import type { AttractionData } from '../types/index.ts'
import { useLang } from '../i18n/LanguageContext.tsx'

interface AttractionStatusProps {
  attractions: AttractionData
}

export function AttractionStatus({ attractions }: AttractionStatusProps) {
  const { t } = useLang()
  const hasClosures = attractions.currentClosures.length > 0
  const hasMaintenance = attractions.plannedMaintenance.length > 0
  const allClear = !hasClosures && !hasMaintenance

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🎡</span>
        <h2 className="card-title">{t.attractionCardTitle}</h2>
      </div>

      {allClear ? (
        <div className="attraction-all-clear">
          <span className="all-clear-icon">✅</span>
          <p>{t.allClearText}</p>
        </div>
      ) : (
        <>
          {hasClosures && (
            <div className="attraction-section">
              <h3 className="attraction-section__title">
                <span className="status-dot status-dot--red" />
                {t.seasonalClosuresTitle}
              </h3>
              <ul className="attraction-list">
                {attractions.currentClosures.map((name) => (
                  <li key={name} className="attraction-item attraction-item--closed">
                    <span className="attraction-name">{name}</span>
                    <span className="attraction-badge attraction-badge--closed">{t.closedBadge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasMaintenance && (
            <div className="attraction-section">
              <h3 className="attraction-section__title">
                <span className="status-dot status-dot--amber" />
                {t.plannedMaintenanceTitle}
              </h3>
              <ul className="attraction-list">
                {attractions.plannedMaintenance.map(({ name, reason }) => (
                  <li key={name} className="attraction-item attraction-item--maintenance">
                    <div>
                      <span className="attraction-name">{name}</span>
                      <p className="attraction-reason">{reason}</p>
                    </div>
                    <span className="attraction-badge attraction-badge--maintenance">{t.maintenanceBadge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  )
}
