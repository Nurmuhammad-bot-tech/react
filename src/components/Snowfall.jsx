import React, { useMemo } from 'react'

const FLAKE_SYMBOLS = ['❄', '❅', '•', '❄', '•', '❆']

function Snowfall({ count = 34 }) {
  const flakes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const left = ((i * 37) % 100) + ((i % 3) * 0.7)
      const size = 10 + (i % 5) * 3.5
      const duration = 7 + (i % 6) * 2.1
      const delay = -((i * 1.37) % 12)
      const drift = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)
      const opacity = 0.45 + (i % 4) * 0.14
      const symbol = FLAKE_SYMBOLS[i % FLAKE_SYMBOLS.length]

      return {
        id: i,
        symbol,
        style: {
          left: `${Math.min(left, 98)}%`,
          fontSize: `${size}px`,
          opacity,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          '--snow-drift': `${drift}px`,
        },
      }
    })
  }, [count])

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span key={flake.id} className="snowflake" style={flake.style}>
          {flake.symbol}
        </span>
      ))}
    </div>
  )
}

export default Snowfall
