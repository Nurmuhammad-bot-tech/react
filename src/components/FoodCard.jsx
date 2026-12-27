import React from 'react'
import { formatNarx } from '../data/translations'

function FoodCard({ emoji, nom, narx, rasm, miqdor = 0, onSavatga, t }) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        {rasm ? (
          <img src={rasm} alt={nom} className="food-image" loading="lazy" />
        ) : (
          <span className="food-emoji" aria-hidden="true">
            {emoji}
          </span>
        )}
        {miqdor > 0 && (
          <span className="food-card-badge" aria-label={t.inCart(miqdor)}>
            {miqdor}
          </span>
        )}
      </div>
      <h3 className="food-name">
        <span className="food-title-emoji" aria-hidden="true">
          {emoji}
        </span>{' '}
        {nom}
      </h3>
      <p className="food-price">{formatNarx(narx, t.currency)}</p>
      <button
        type="button"
        className="btn-primary food-btn"
        onClick={onSavatga}
      >
        {miqdor > 0 ? t.inCart(miqdor) : t.addToCart}
      </button>
    </article>
  )
}

export default FoodCard
