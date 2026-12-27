import React from 'react'
import FoodCard from './FoodCard'

function TaomlarGrid({ taomlar, savatMap, onSavatga, emptyMessage, t }) {
  return (
    <section id="taomlar" className="foods-section">
      <div className="container">
        <div className="foods-header">
          <h2 className="section-title">{t.foodsTitle}</h2>
          <span className="foods-count">{t.itemsCount(taomlar.length)}</span>
        </div>

        {taomlar.length === 0 ? (
          <div className="foods-empty">
            <span aria-hidden="true" className="foods-empty-icon">
              🔎
            </span>
            <p>{emptyMessage || t.emptyCategory}</p>
          </div>
        ) : (
          <div className="foods-grid">
            {taomlar.map((taom) => (
              <FoodCard
                key={taom.id}
                emoji={taom.emoji}
                nom={t.foods[taom.id] || taom.nom}
                narx={taom.narx}
                rasm={taom.rasm}
                miqdor={savatMap[taom.id] || 0}
                onSavatga={() => onSavatga(taom)}
                t={t}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default TaomlarGrid
