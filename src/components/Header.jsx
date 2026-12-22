import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import UiIcon from './UiIcon'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { path: '/', label: '首頁' },
    { path: '/practice', label: '題庫練習' },
    { path: '/study', label: '題庫分段導讀' },
    { path: '/guide', label: '考照百科' },
    { path: '/notebook', label: '錯題本' },
    { path: '/about', label: '關於我們' },
    { path: '/contact', label: '聯絡我們' },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="header-logo" aria-label="計程車題庫練習">
          <span className="logo-icon"><UiIcon name="taxi" /></span>
          <span className="logo-text">計程車題庫練習</span>
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="選單"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
