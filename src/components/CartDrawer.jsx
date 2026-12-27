import React from 'react'
import { formatNarx } from '../data/translations'

function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onCheckout,
  orderPlaced,
  t,
}) {
  if (!isOpen) return null

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.narx * item.miqdor,
    0,
  )

  return (
    <div className="cart-overlay" onClick={onClose} role="presentation">
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t.cartTitle}
      >
        <div className="cart-header">
          <h2 className="cart-title">🛒 {t.cartTitle}</h2>
          <button
            type="button"
            className="cart-close-btn"
            onClick={onClose}
            aria-label={t.close}
          >
            ✕
          </button>
        </div>

        <div className="cart-body">
          {orderPlaced ? (
            <div className="cart-success">
              <span className="cart-success-icon" aria-hidden="true">
                ✅
              </span>
              <p>{t.orderSuccess}</p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">
                🛍️
              </span>
              <p className="cart-empty-title">{t.cartEmpty}</p>
              <p className="cart-empty-hint">{t.cartEmptyHint}</p>
            </div>
          ) : (
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.rasm}
                    alt={t.foods[item.id] || item.nom}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <p className="cart-item-name">
                      {t.foods[item.id] || item.nom}
                    </p>
                    <p className="cart-item-price">
                      {formatNarx(item.narx * item.miqdor, t.currency)}
                    </p>
                    <div className="cart-qty-controls">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onDecrement(item.id)}
                        aria-label="-"
                      >
                        −
                      </button>
                      <span className="qty-value">{item.miqdor}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onIncrement(item.id)}
                        aria-label="+"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => onRemove(item.id)}
                    aria-label={t.remove}
                    title={t.remove}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && !orderPlaced && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span>{t.total}:</span>
              <strong>{formatNarx(totalPrice, t.currency)}</strong>
            </div>
            <div className="cart-footer-actions">
              <button
                type="button"
                className="btn-secondary cart-clear-btn"
                onClick={onClear}
              >
                {t.clearCart}
              </button>
              <button
                type="button"
                className="btn-primary cart-checkout-btn"
                onClick={onCheckout}
              >
                {t.checkout}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
