import React, { useEffect, useMemo, useState } from 'react'
import Navbar, { NAV_PAGES } from './components/Navbar'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'
import Kategoriyalar from './components/Kategoriyalar'
import TaomlarGrid from './components/TaomlarGrid'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Snowfall from './components/Snowfall'
import PromotionsPage from './pages/PromotionsPage'
import AboutPage from './pages/AboutPage'
import DeliveryPage from './pages/DeliveryPage'
import ContactPage from './pages/ContactPage'
import { translations } from './data/translations'

import lavashImg from './assets/foods/lavash.jpg'
import pishloqliLavashImg from './assets/foods/pishloqli-lavash.jpg'
import achchiqLavashImg from './assets/foods/achchiq-lavash.jpg'
import burgerImg from './assets/foods/burger.jpg'
import tovuqliBurgerImg from './assets/foods/tovuqli-burger.jpg'
import hotdogImg from './assets/foods/hotdog.jpg'
import friImg from './assets/foods/fri.jpg'
import pitsaImg from './assets/foods/pitsa.jpg'
import margaritaImg from './assets/foods/margarita.jpg'
import fourCheeseImg from './assets/foods/four-cheese.jpg'
import kolaImg from './assets/foods/kola.jpg'

const taomlar = [
  { id: 1, nom: "Mol go'shtli Lavash", narx: 34000, emoji: '🌯', kategoriya: 'lavash', rasm: lavashImg },
  { id: 2, nom: 'Pishloqli Lavash', narx: 36000, emoji: '🌯', kategoriya: 'lavash', rasm: pishloqliLavashImg },
  { id: 3, nom: 'Achchiq Lavash', narx: 35000, emoji: '🌶️', kategoriya: 'lavash', rasm: achchiqLavashImg },
  { id: 4, nom: 'Klassik Burger', narx: 32000, emoji: '🍔', kategoriya: 'burger', rasm: burgerImg },
  { id: 5, nom: 'Tovuqli Burger', narx: 29000, emoji: '🍗', kategoriya: 'burger', rasm: tovuqliBurgerImg },
  { id: 6, nom: 'Hot-Dog Maxi', narx: 24000, emoji: '🌭', kategoriya: 'burger', rasm: hotdogImg },
  { id: 7, nom: 'Kartoshka Fri', narx: 16000, emoji: '🍟', kategoriya: 'burger', rasm: friImg },
  { id: 8, nom: 'Pepperoni Pitsa', narx: 68000, emoji: '🍕', kategoriya: 'pizza', rasm: pitsaImg },
  { id: 9, nom: 'Margarita Pitsa', narx: 56000, emoji: '🍕', kategoriya: 'pizza', rasm: margaritaImg },
  { id: 10, nom: "To'rt Pishloq Pitsa", narx: 64000, emoji: '🧀', kategoriya: 'pizza', rasm: fourCheeseImg },
  { id: 11, nom: 'Kola 0.5L', narx: 10000, emoji: '🥤', kategoriya: 'drinks', rasm: kolaImg },
  { id: 12, nom: 'Limonli Kola 1L', narx: 16000, emoji: '🍋', kategoriya: 'drinks', rasm: kolaImg },
]

function getPageFromHash() {
  const hash = window.location.hash
  const matched = NAV_PAGES.find((page) => page.hash === hash)
  return matched ? matched.id : 'home'
}

function App() {
  const [til, setTil] = useState('uz')
  const [faolSahifa, setFaolSahifa] = useState(getPageFromHash)
  const [faolKategoriya, setFaolKategoriya] = useState('all')
  const [qidiruv, setQidiruv] = useState('')
  const [savat, setSavat] = useState([])
  const [savatOchiq, setSavatOchiq] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const t = translations[til]

  useEffect(() => {
    document.documentElement.lang = til
    document.title = t.pageTitle
  }, [til, t.pageTitle])

  useEffect(() => {
    const onHashChange = () => {
      setFaolSahifa(getPageFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleSahifaTanlash = (pageId) => {
    const target = NAV_PAGES.find((p) => p.id === pageId)
    setFaolSahifa(pageId)
    if (target) {
      window.location.hash = target.hash
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const saralanganTaomlar = useMemo(() => {
    const normalizedQuery = qidiruv.trim().toLowerCase()
    return taomlar.filter((taom) => {
      const categoryMatch =
        faolKategoriya === 'all' || taom.kategoriya === faolKategoriya
      if (!categoryMatch) return false
      if (!normalizedQuery) return true

      const localizedName = (t.foods[taom.id] || '').toLowerCase()
      const baseName = taom.nom.toLowerCase()
      return (
        localizedName.includes(normalizedQuery) ||
        baseName.includes(normalizedQuery)
      )
    })
  }, [faolKategoriya, qidiruv, t.foods])

  const savatSoni = useMemo(
    () => savat.reduce((sum, item) => sum + item.miqdor, 0),
    [savat],
  )

  const savatMap = useMemo(() => {
    const map = {}
    savat.forEach((item) => {
      map[item.id] = item.miqdor
    })
    return map
  }, [savat])

  const handleSavatgaQoshish = (taom) => {
    setOrderPlaced(false)
    setSavat((prev) => {
      const mavjud = prev.find((item) => item.id === taom.id)
      if (mavjud) {
        return prev.map((item) =>
          item.id === taom.id ? { ...item, miqdor: item.miqdor + 1 } : item,
        )
      }
      return [...prev, { ...taom, miqdor: 1 }]
    })
  }

  const handleIncrement = (id) => {
    setSavat((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, miqdor: item.miqdor + 1 } : item,
      ),
    )
  }

  const handleDecrement = (id) => {
    setSavat((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, miqdor: item.miqdor - 1 } : item,
        )
        .filter((item) => item.miqdor > 0),
    )
  }

  const handleRemove = (id) => {
    setSavat((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClear = () => {
    setSavat([])
    setOrderPlaced(false)
  }

  const handleCheckout = () => {
    setSavat([])
    setOrderPlaced(true)
  }

  const handleSavatOchish = () => {
    setOrderPlaced(false)
    setSavatOchiq(true)
  }

  return (
    <div className="app">
      <Snowfall count={36} />
      <Navbar
        faolSahifa={faolSahifa}
        onSahifaTanlash={handleSahifaTanlash}
        savatSoni={savatSoni}
        til={til}
        onTilAlmashtirish={setTil}
        onSavatOchish={handleSavatOchish}
        t={t}
      />

      <main className="main-content">
        {faolSahifa === 'home' && (
          <>
            <Hero t={t} />
            <SearchBar value={qidiruv} onChange={setQidiruv} t={t} />
            <Kategoriyalar
              faolKategoriya={faolKategoriya}
              onKategoriyaTanlash={setFaolKategoriya}
              t={t}
            />
            <TaomlarGrid
              taomlar={saralanganTaomlar}
              savatMap={savatMap}
              onSavatga={handleSavatgaQoshish}
              emptyMessage={qidiruv.trim() ? t.searchEmpty : t.emptyCategory}
              t={t}
            />
          </>
        )}

        {faolSahifa === 'promos' && (
          <PromotionsPage
            taomlar={taomlar}
            onSavatga={handleSavatgaQoshish}
            t={t}
          />
        )}

        {faolSahifa === 'delivery' && <DeliveryPage t={t} />}
        {faolSahifa === 'about' && <AboutPage t={t} />}
        {faolSahifa === 'contact' && <ContactPage t={t} />}
      </main>

      <Footer onSahifaTanlash={handleSahifaTanlash} t={t} />

      <CartDrawer
        isOpen={savatOchiq}
        onClose={() => setSavatOchiq(false)}
        cartItems={savat}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClear={handleClear}
        onCheckout={handleCheckout}
        orderPlaced={orderPlaced}
        t={t}
      />
    </div>
  )
}

export default App
