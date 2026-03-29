import type { AttractionData } from '../types/index.ts'

interface AttractionStatusProps {
  attractions: AttractionData
}

export function AttractionStatus({ attractions }: AttractionStatusProps) {
  const hasClosures = attractions.currentClosures.length > 0
  const hasMaintenance = attractions.plannedMaintenance.length > 0
  const allClear = !hasClosures && !hasMaintenance

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🎡</span>
        <h2 className="card-title">Attractie Status</h2>
      </div>

      {allClear ? (
        <div className="attraction-all-clear">
          <span className="all-clear-icon">✅</span>
          <p>Alle grote attracties rijden vandaag</p>
        </div>
      ) : (
        <>
          {hasClosures && (
            <div className="attraction-section">
              <h3 className="attraction-section__title">
                <span className="status-dot status-dot--red" />
                Seizoenssluitingen
              </h3>
              <ul className="attraction-list">
                {attractions.currentClosures.map((name) => (
                  <li key={name} className="attraction-item attraction-item--closed">
                    <span className="attraction-name">{name}</span>
                    <span className="attraction-badge attraction-badge--closed">Gesloten</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasMaintenance && (
            <div className="attraction-section">
              <h3 className="attraction-section__title">
                <span className="status-dot status-dot--amber" />
                Gepland Onderhoud
              </h3>
              <ul className="attraction-list">
                {attractions.plannedMaintenance.map(({ name, reason }) => (
                  <li key={name} className="attraction-item attraction-item--maintenance">
                    <div>
                      <span className="attraction-name">{name}</span>
                      <p className="attraction-reason">{reason}</p>
                    </div>
                    <span className="attraction-badge attraction-badge--maintenance">Onderhoud</span>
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
