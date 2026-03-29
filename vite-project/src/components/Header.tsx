interface HeaderProps {
  showLive: boolean
}

export function Header({ showLive }: HeaderProps) {
  return (
    <header className="header-wrap">
      <div className="header-inner">
        <div className="header-title-row">
          <div className="mirror-icon" aria-hidden="true">✦</div>
          <div>
            <h1 className="app-title">Efteling Magical Companion</h1>
            <p className="app-subtitle">Jouw magische spiegel in de toekomst</p>
          </div>
          <div className="mirror-icon" aria-hidden="true">✦</div>
        </div>

        {showLive && (
          <div className="live-badge" role="status" aria-label="Live informatie">
            <span className="live-dot" aria-hidden="true" />
            <span>Live updates</span>
          </div>
        )}
      </div>
    </header>
  )
}
