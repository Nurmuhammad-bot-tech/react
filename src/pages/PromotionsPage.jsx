import React, { useState } from 'react'

function PromotionsPage({ taomlar, onSavatga, t }) {
  const [copiedId, setCopiedId] = useState(null)
  const page = t.promosPage

  const handleCopy = async (id, code) => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setCopiedId(id)
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000)
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <span className="hero-tag">{page.tag}</span>
          <h1 className="page-title">{page.title}</h1>
          <p className="page-subtitle">{page.subtitle}</p>
        </div>

        <div className="promos-grid">
          {page.items.map((promo) => {
            const food = taomlar.find((item) => item.id === promo.foodId)
            return (
              <article key={promo.id} className="promo-card">
                <div className="promo-image-wrap">
                  {food && (
                    <img
                      src={food.rasm}
                      alt={promo.title}
                      className="promo-image"
                    />
                  )}
                  <span className="promo-badge">{promo.badge}</span>
                </div>

                <div className="promo-content">
                  <h2 className="promo-title">{promo.title}</h2>
                  <p className="promo-desc">{promo.desc}</p>

                  <div className="promo-prices">
                    <span className="promo-old-price">{promo.oldPrice}</span>
                    <span className="promo-new-price">{promo.newPrice}</span>
                  </div>

                  <div className="promo-code-row">
                    <div>
                      <span className="promo-code-label">
                        {page.promoCodeLabel}:
                      </span>{' '}
                      <strong className="promo-code-value">{promo.code}</strong>
                    </div>
                    <button
                      type="button"
                      className="promo-copy-btn"
                      onClick={() => handleCopy(promo.id, promo.code)}
                    >
                      {copiedId === promo.id ? page.copiedBtn : page.copyBtn}
                    </button>
                  </div>

                  {food && (
                    <button
                      type="button"
                      className="btn-primary promo-order-btn"
                      onClick={() => onSavatga(food)}
                    >
                      {page.orderItemBtn}
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PromotionsPage
