import React from 'react'

function AboutPage({ t }) {
  const page = t.aboutPage

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <span className="hero-tag">{page.tag}</span>
          <h1 className="page-title">{page.title}</h1>
          <p className="page-subtitle">{page.subtitle}</p>
        </div>

        <div className="stats-grid">
          {page.stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <strong className="stat-value">{stat.value}</strong>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <h2 className="section-title about-values-title">{page.valuesTitle}</h2>
        <div className="values-grid">
          {page.values.map((val) => (
            <article key={val.title} className="value-card">
              <span className="value-icon" aria-hidden="true">
                {val.icon}
              </span>
              <h3 className="value-title">{val.title}</h3>
              <p className="value-desc">{val.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutPage
