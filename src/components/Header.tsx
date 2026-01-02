import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#gradient)" />
                <path d="M16 8v16M8 16h16" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#2563eb" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div>
              <h1 className="header-title">TechSolutions</h1>
              <p className="header-subtitle">Gestor de Posts Profesional</p>
            </div>
          </div>
          <p className="header-description">
            Conectado a JSONPlaceholder API
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header
