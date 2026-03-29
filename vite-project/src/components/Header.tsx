import { useLang } from '../i18n/LanguageContext.tsx'
import type { Lang } from '../i18n/translations.ts'

interface HeaderProps {
  showLive: boolean
}

export function Header({ showLive }: HeaderProps) {
  const { t, lang, setLang } = useLang()

  return (
    <header className="header-wrap">
      <div className="header-inner">
        <div className="header-title-row">
          <div className="mirror-icon" aria-hidden="true">✦</div>
          <div>
            <h1 className="app-title">{t.appTitle}</h1>
            <p className="app-subtitle">{t.appSubtitle}</p>
          </div>
          <div className="mirror-icon" aria-hidden="true">✦</div>
        </div>

        <div className="header-controls">
          {showLive && (
            <div className="live-badge" role="status" aria-label={t.liveUpdates}>
              <span className="live-dot" aria-hidden="true" />
              <span>{t.liveUpdates}</span>
            </div>
          )}

          <div className="lang-toggle" role="group" aria-label="Language">
            {(['en', 'nl'] as Lang[]).map((l) => (
              <button
                key={l}
                className={`lang-btn ${lang === l ? 'lang-btn--active' : ''}`}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
