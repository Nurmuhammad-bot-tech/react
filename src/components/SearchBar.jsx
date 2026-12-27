import React from 'react'

function SearchBar({ value, onChange, t }) {
  return (
    <section className="search-section" aria-label={t.searchPlaceholder}>
      <div className="container">
        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            type="text"
            className="search-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
          />
          {value && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onChange('')}
              aria-label={t.clearSearch}
              title={t.clearSearch}
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

export default SearchBar
