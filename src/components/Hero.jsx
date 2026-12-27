import React from 'react'
import burgerImg from '../assets/foods/burger.jpg'
import pitsaImg from '../assets/foods/pitsa.jpg'
import lavashImg from '../assets/foods/lavash.jpg'
import friImg from '../assets/foods/fri.jpg'

function Hero({ t }) {
  const handleOrderClick = () => {
    const section = document.getElementById('taomlar')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-tag">{t.heroTag}</span>
            <h1 className="hero-title">{t.heroTitle}</h1>
            <p className="hero-subtitle">{t.heroSubtitle}</p>
            <button
              type="button"
              className="btn-primary hero-cta"
              onClick={handleOrderClick}
            >
              {t.orderNow}
            </button>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-card">
              <img src={burgerImg} alt="Burger" className="hero-photo" />
            </div>
            <div className="hero-photo-card">
              <img src={pitsaImg} alt="Pizza" className="hero-photo" />
            </div>
            <div className="hero-photo-card">
              <img src={lavashImg} alt="Lavash" className="hero-photo" />
            </div>
            <div className="hero-photo-card">
              <img src={friImg} alt="Fries" className="hero-photo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
