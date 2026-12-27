import React, { useState } from 'react'

function ContactPage({ t }) {
  const page = t.contactPage
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return
    setSent(true)
    setForm({ name: '', phone: '', message: '' })
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <span className="hero-tag">{page.tag}</span>
          <h1 className="page-title">{page.title}</h1>
          <p className="page-subtitle">{page.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h2 className="contact-card-title">{page.infoTitle}</h2>
            <div className="contact-detail-list">
              <div className="contact-detail">
                <span className="contact-icon" aria-hidden="true">
                  📍
                </span>
                <div>
                  <strong>{t.addressLabel}</strong>
                  <p>{t.addressValue}</p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-icon" aria-hidden="true">
                  📞
                </span>
                <div>
                  <strong>{t.phoneLabel}</strong>
                  <p>
                    <a href="tel:+998901234567">+998 90 123 45 67</a>
                  </p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-icon" aria-hidden="true">
                  🕒
                </span>
                <div>
                  <strong>{page.hoursLabel}</strong>
                  <p>{page.hoursValue}</p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-icon" aria-hidden="true">
                  ✉️
                </span>
                <div>
                  <strong>{page.emailLabel}</strong>
                  <p>
                    <a href="mailto:info@teztaom.uz">info@teztaom.uz</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2 className="contact-card-title">{page.formTitle}</h2>

            {sent && (
              <div className="contact-sent-banner" role="status">
                ✅ {page.sentMessage}
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="form-field">
                <span>{page.nameLabel}</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setSent(false)
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }}
                  placeholder={page.namePlaceholder}
                  required
                />
              </label>

              <label className="form-field">
                <span>{page.phoneLabel}</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setSent(false)
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }}
                  placeholder={page.phonePlaceholder}
                  required
                />
              </label>

              <label className="form-field">
                <span>{page.messageLabel}</span>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) => {
                    setSent(false)
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }}
                  placeholder={page.messagePlaceholder}
                  required
                />
              </label>

              <button type="submit" className="btn-primary contact-submit-btn">
                {page.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
