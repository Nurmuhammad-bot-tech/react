import React from 'react'

function DeliveryPage({ t }) {
  const page = t.deliveryPage

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <span className="hero-tag">{page.tag}</span>
          <h1 className="page-title">{page.title}</h1>
          <p className="page-subtitle">{page.subtitle}</p>
        </div>

        <h2 className="section-title">{page.stepsTitle}</h2>
        <div className="steps-grid">
          {page.steps.map((step) => (
            <article key={step.num} className="step-card">
              <span className="step-num">{step.num}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </article>
          ))}
        </div>

        <div className="delivery-table-card">
          <h2 className="section-title">{page.zonesTitle}</h2>
          <div className="table-wrap">
            <table className="delivery-table">
              <thead>
                <tr>
                  {page.tableHeaders.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.zones.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td className="price-cell">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="delivery-free-note">🎁 {page.freeNote}</p>
        </div>

        <div className="payments-card">
          <h2 className="section-title">{page.paymentsTitle}</h2>
          <div className="payments-list">
            {page.payments.map((method) => (
              <span key={method} className="payment-pill">
                💳 {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DeliveryPage
