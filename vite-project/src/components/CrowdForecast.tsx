import type { CrowdData, CrowdLevel } from '../types/index.ts'

interface CrowdForecastProps {
  crowd: CrowdData
}

const CROWD_CONFIG: Record<CrowdLevel, { color: string; bg: string; emoji: string; label: string }> = {
  'Low':       { color: '#166534', bg: '#dcfce7', emoji: '😌', label: 'Rustig' },
  'Moderate':  { color: '#854d0e', bg: '#fef9c3', emoji: '🙂', label: 'Gemiddeld' },
  'High':      { color: '#9a3412', bg: '#ffedd5', emoji: '😅', label: 'Druk' },
  'Very High': { color: '#7f1d1d', bg: '#fee2e2', emoji: '😰', label: 'Zeer druk' },
}

export function CrowdForecast({ crowd }: CrowdForecastProps) {
  const cfg = CROWD_CONFIG[crowd.level]

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">👥</span>
        <h2 className="card-title">Drukte Voorspelling</h2>
      </div>

      <div className="crowd-level-badge" style={{ color: cfg.color, backgroundColor: cfg.bg }}>
        <span className="crowd-emoji">{cfg.emoji}</span>
        <span className="crowd-label">{cfg.label}</span>
        <span className="crowd-level-text">{crowd.level}</span>
      </div>

      <div className="crowd-score-bar" aria-label={`Drukteniveau ${crowd.score} van 10`}>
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
        <p className="crowd-reasons__label">Redenen voor deze voorspelling:</p>
        <ul className="crowd-reasons__list">
          {crowd.reasons.map((reason, i) => (
            <li key={i} className="crowd-reason-tag">{reason}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
