import React from 'react'

function Footer({ onSahifaTanlash, t }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a
            href="#bosh-sahifa"
            className="logo"
            onClick={(e) => {
              e.preventDefault()
              onSahifaTanlash('home')
            }}
          >
            <span className="logo-icon" aria-hidden="true">
              🍔
            </span>
            <span>
              tez<span className="logo-accent">taom</span>
            </span>
          </a>
          <p className="footer-copy">© 2026 teztaom. {t.rights}</p>
        </div>

        <div className="footer-contacts">
          <p>
            <strong>{t.addressLabel}:</strong> {t.addressValue}
          </p>
          <p>
            <strong>{t.phoneLabel}:</strong>{' '}
            <a href="tel:+998901234567">+998 90 123 45 67</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
