const navItems = [
  { to: '#home', label: 'Home' },
  { to: '#about', label: 'About' },
  { to: '#experience', label: 'Experience' },
  { to: '#projects', label: 'Projects' },
  { to: '#skills', label: 'Skills' },
  { to: '#contact', label: 'Contact' },
]

const Header = ({ theme, onToggleTheme }) => {
  const isDark = theme === 'dark'

  return (
    <header className="site-header">
      <a href="#home" className="brand">
        Kondji.dev
      </a>
      <nav className="main-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.to} href={item.to} className="nav-link">
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          aria-pressed={isDark}
        >
          <span className="theme-toggle-track">
            <span className="theme-toggle-thumb" />
          </span>
          <span>{isDark ? 'Dark' : 'Light'}</span>
        </button>
        <a href="#contact" className="cta-button">
          Contact Me
        </a>
      </div>
    </header>
  )
}

export default Header
