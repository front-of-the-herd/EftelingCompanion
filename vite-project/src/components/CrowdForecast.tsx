import type { CrowdData, CrowdLevel } from '../types/index.ts'
import { useLang } from '../i18n/LanguageContext.tsx'

interface CrowdForecastProps {
  crowd: CrowdData
}

const CROWD_BG: Record<CrowdLevel, { color: string; bg: string }> = {
  'Low':       { color: '#166534', bg: '#dcfce7' },
  'Moderate':  { color: '#854d0e', bg: '#fef9c3' },
  'High':      { color: '#9a3412', bg: '#ffedd5' },
  'Very High': { color: '#7f1d1d', bg: '#fee2e2' },
}

export function CrowdForecast({ crowd }: CrowdForecastProps) {
  const { t } = useLang()
  const cfg = CROWD_BG[crowd.level]
  const emoji = t.crowdEmojis[crowd.level]
  const label = t.crowdLevelLabels[crowd.level]

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">👥</span>
        <h2 className="card-title">{t.crowdCardTitle}</h2>
      </div>

      <div className="crowd-level-badge" style={{ color: cfg.color, backgroundColor: cfg.bg }}>
        <span className="crowd-emoji">{emoji}</span>
        <span className="crowd-label">{label}</span>
        <span className="crowd-level-text">{crowd.level}</span>
      </div>

      <div className="crowd-score-bar" aria-label={`${crowd.score}/10`}>
        <div className="crowd-score-track">
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={i}
              className={`crowd-score-segment ${i < crowd.score ? 'crowd-score-segment--filled' : ''}`}
              style={i < crowd.score ? { backgroundColor: cfg.color } : {}}
            />
          ))}
        </div>
        <span className="crowd-score-num">{crowd.score}/10</span>
      </div>

      <div className="crowd-reasons">
        <p className="crowd-reasons__label">{t.crowdReasonsLabel}</p>
        <ul className="crowd-reasons__list">
          {crowd.reasons.map((reason, i) => (
            <li key={i} className="crowd-reason-tag">{reason}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
