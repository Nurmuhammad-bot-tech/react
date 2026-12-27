import React, { useState } from 'react'

const LANGUAGES = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
]

export const NAV_PAGES = [
  { id: 'home', hash: '#bosh-sahifa' },
  { id: 'promos', hash: '#aksiyalar' },
  { id: 'delivery', hash: '#yetkazib-berish' },
  { id: 'about', hash: '#biz-haqimizda' },
  { id: 'contact', hash: '#aloqa' },
]

function Navbar({
  faolSahifa,
  onSahifaTanlash,
  savatSoni = 0,
  til,
  onTilAlmashtirish,
  onSavatOchish,
  t,
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSelect = (pageId) => {
    onSahifaTanlash(pageId)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#bosh-sahifa"
          className="logo"
          aria-label="teztaom"
          onClick={(e) => {
            e.preventDefault()
            handleSelect('home')
          }}
        >
          <span className="logo-icon" aria-hidden="true">
            🍔
          </span>
          <span>
            tez<span className="logo-accent">taom</span>
          </span>
        </a>

        <nav className="nav-links" aria-label={t.pagesLabel}>
          {NAV_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              className={`nav-link ${faolSahifa === page.id ? 'active' : ''}`}
              onClick={() => handleSelect(page.id)}
              aria-current={faolSahifa === page.id ? 'page' : undefined}
            >
              {t.nav[page.id]}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <div className="lang-switcher" role="group" aria-label="Language">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`lang-btn ${til === lang.code ? 'active' : ''}`}
                onClick={() => onTilAlmashtirish(lang.code)}
                aria-pressed={til === lang.code}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-primary cart-btn"
            onClick={onSavatOchish}
          >
            <span aria-hidden="true">🛒</span>
            <span className="cart-btn-label">{t.cart}</span>
            <span className="cart-badge">{savatSoni}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label={t.pagesLabel}>
          <div className="container mobile-nav-inner">
            {NAV_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                className={`mobile-nav-link ${faolSahifa === page.id ? 'active' : ''}`}
                onClick={() => handleSelect(page.id)}
              >
                {t.nav[page.id]}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
