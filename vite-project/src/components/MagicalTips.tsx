import type { MagicalTip } from '../types/index.ts'
import { useLang } from '../i18n/LanguageContext.tsx'

interface MagicalTipsProps {
  tips: MagicalTip[]
}

export function MagicalTips({ tips }: MagicalTipsProps) {
  const { t } = useLang()

  return (
    <div className="card tips-card">
      <div className="card-header">
        <span className="card-icon">🪄</span>
        <h2 className="card-title">{t.tipsCardTitle}</h2>
      </div>

      <ol className="tips-list">
        {tips.map((tip, i) => (
          <li key={i} className="tip-item">
            <div className="tip-number">{i + 1}</div>
            <div className="tip-content">
              <div className="tip-header">
                <span className="tip-icon" aria-hidden="true">{tip.icon}</span>
                <h3 className="tip-title">{tip.title}</h3>
              </div>
              <p className="tip-body">{tip.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
