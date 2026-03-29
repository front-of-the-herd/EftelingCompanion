import type { TravelData, TrafficLevel, TrainStatus } from '../types/index.ts'
import { useLang } from '../i18n/LanguageContext.tsx'

interface TravelHubProps {
  travel: TravelData
}

const TRAFFIC_CONFIG: Record<TrafficLevel, { color: string; bg: string; emoji: string }> = {
  Clear:    { color: '#166534', bg: '#dcfce7', emoji: '🟢' },
  Light:    { color: '#3f6212', bg: '#ecfccb', emoji: '🟡' },
  Moderate: { color: '#92400e', bg: '#fef3c7', emoji: '🟠' },
  Heavy:    { color: '#7f1d1d', bg: '#fee2e2', emoji: '🔴' },
}

const TRAIN_CONFIG: Record<TrainStatus, { color: string; bg: string }> = {
  Normal:    { color: '#166534', bg: '#dcfce7' },
  Limited:   { color: '#92400e', bg: '#fef3c7' },
  Disrupted: { color: '#7f1d1d', bg: '#fee2e2' },
}

export function TravelHub({ travel }: TravelHubProps) {
  const { t } = useLang()
  const trafficCfg = TRAFFIC_CONFIG[travel.localTraffic.level]

  return (
    <div className="card travel-card">
      <div className="card-header">
        <span className="card-icon">🗺️</span>
        <h2 className="card-title">{t.travelCardTitle}</h2>
      </div>

      <section className="travel-section">
        <h3 className="travel-section__title">{t.localTrafficTitle}</h3>
        <div className="traffic-status" style={{ backgroundColor: trafficCfg.bg, borderColor: trafficCfg.color }}>
          <span className="traffic-emoji" aria-hidden="true">{trafficCfg.emoji}</span>
          <div>
            <span className="traffic-level" style={{ color: trafficCfg.color }}>
              {t.trafficLevelLabels[travel.localTraffic.level]}
            </span>
            <p className="traffic-desc">{travel.localTraffic.description}</p>
          </div>
        </div>
      </section>

      <section className="travel-section">
        <h3 className="travel-section__title">{t.gatewaysTitle}</h3>
        <div className="gateway-grid">
          {travel.gateways.map((gw) => (
            <div key={gw.name} className={`gateway-card ${gw.statusOk ? 'gateway-card--ok' : 'gateway-card--warn'}`}>
              <span className="gateway-icon" aria-hidden="true">
                {gw.type === 'airport' ? '✈️' : '⛴️'}
              </span>
              <div className="gateway-info">
                <span className="gateway-name">{gw.name}</span>
                <span className={`gateway-status ${gw.statusOk ? 'gateway-status--ok' : 'gateway-status--warn'}`}>
                  {gw.status}
                </span>
                <span className="gateway-time">🕐 {gw.travelTime} {t.toPark}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="travel-section">
        <h3 className="travel-section__title">{t.trainsTitle}</h3>
        <ul className="train-list">
          {travel.trains.map((train) => {
            const cfg = TRAIN_CONFIG[train.status]
            return (
              <li key={train.route} className="train-item">
                <div className="train-info">
                  <span className="train-route">🚆 {train.route}</span>
                  <p className="train-note">{train.note}</p>
                </div>
                <span className="train-badge" style={{ color: cfg.color, backgroundColor: cfg.bg }}>
                  {t.trainStatusLabels[train.status]}
                </span>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
