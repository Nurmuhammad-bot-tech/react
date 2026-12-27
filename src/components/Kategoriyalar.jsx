import React from 'react'

const CATEGORY_KEYS = ['all', 'lavash', 'burger', 'pizza', 'drinks']

function Kategoriyalar({ faolKategoriya, onKategoriyaTanlash, t }) {
  return (
    <section className="categories-section" aria-label={t.categoriesTitle}>
      <div className="container">
        <h2 className="section-title">{t.categoriesTitle}</h2>
        <div className="categories-list">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={`category-btn ${faolKategoriya === key ? 'active' : ''}`}
              onClick={() => onKategoriyaTanlash(key)}
              aria-pressed={faolKategoriya === key}
            >
              {t.categories[key]}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Kategoriyalar
