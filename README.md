# 🍔 teztaom — Fast-food yetkazib berish sayti

**teztaom** — Vite + React da qurilgan, fast-food mahsulotlarini tezkor yetkazib berish veb-sayti. Sayt 3 ta tilni (`UZ`, `RU`, `EN`), real vaqtda qidirish va kategoriya bo'yicha filtrlashni, ishlaydigan savat oynasini (`CartDrawer`) hamda tepadan yog'ib turadigan qor effektini (`Snowfall`) qo'llab-quvvatlaydi.

---

## 1. Sayt bo'laklari (Sahifalar ro'yxati va Bosh sahifa bo'limlari)

### Sahifalar ro'yxati
| № | Sahifa | Hash havola | Fayl | Vazifasi |
|---|--------|-------------|------|----------|
| 1 | **Bosh sahifa** | `#bosh-sahifa` | `src/App.jsx` | Hero, qidiruv, kategoriyalar va taomlar menyusi |
| 2 | **Aksiyalar** | `#aksiyalar` | `src/pages/PromotionsPage.jsx` | Chegirmalar, promokod nusxa olish va savatga qo'shish |
| 3 | **Yetkazib berish** | `#yetkazib-berish` | `src/pages/DeliveryPage.jsx` | 3 bosqichli jarayon, tumanlar bo'yicha narx jadvali va to'lov usullari |
| 4 | **Biz haqimizda** | `#biz-haqimizda` | `src/pages/AboutPage.jsx` | Brend haqida ma'lumot, statistika va asosiy afzalliklar |
| 5 | **Aloqa** | `#aloqa` | `src/pages/ContactPage.jsx` | Manzil, telefon, ish vaqti, email va xabar yuborish formasi |

### Bosh sahifaning bo'limlari
1. **Navbar** (`src/components/Navbar.jsx`) — `teztaom` logotipi, 5 ta sahifa havolasi, `UZ | RU | EN` til almashtirgich, «Savat» tugmasi (mahsulotlar soni bilan) va mobil menyu.
2. **Hero** (`src/components/Hero.jsx`) — asosiy sarlavha, qisqa tavsif, «Buyurtma berish» tugmasi va 4 ta fast-food rasmi.
3. **SearchBar** (`src/components/SearchBar.jsx`) — mahsulotlarni nom bo'yicha real vaqtda qidirish va tozalash (`✕`) tugmasi.
4. **Kategoriyalar** (`src/components/Kategoriyalar.jsx`) — 5 ta kategoriya tugmasi (`Barchasi`, `Lavash`, `Burger`, `Pitsa`, `Ichimliklar`).
5. **Taomlar grid** (`src/components/TaomlarGrid.jsx` + `src/components/FoodCard.jsx`) — fast-food mahsulotlarini `map()` orqali alohida `FoodCard` kartochka komponentiga `props` bilan uzatib chizuvchi bo'lim.
6. **Footer** (`src/components/Footer.jsx`) — logo, mualliflik huquqi, manzil va telefon raqami.

*Qo'shimcha umumiy komponentlar:*
- `src/components/CartDrawer.jsx` — o'ng tomondan ochiladigan savat oynasi (`−`/`+`, o'chirish, tozalash, jami summa, buyurtma tasdiqlash).
- `src/components/Snowfall.jsx` — butun sahifa bo'ylab tepadan yog'ib turadigan qor effekti.

---

## 2. Ikki bo'lim uchun aniq promptlar (har biri 3 qismdan iborat)

### 1-bo'lim prompti: Qidiruv va Kategoriyalar (`SearchBar` + `Kategoriyalar`)

> **1) Vazifa (nima qurish kerak):**  
> Vite + React loyiham (`teztaom`) Bosh sahifasida fast-food mahsulotlarini tezkor topish uchun `SearchBar` va `Kategoriyalar` bo'limlarini alohida komponentlar (`src/components/SearchBar.jsx`, `src/components/Kategoriyalar.jsx`) sifatida qur.
>
> **2) Tarkibi va texnik talablar (`state`, `props`, `map`):**  
> - `Kategoriyalar` komponentida `['all', 'lavash', 'burger', 'pizza', 'drinks']` kalitlari asosida `map` bilan 5 ta tugma chizilsin: `Barchasi`, `Lavash`, `Burger`, `Pitsa`, `Ichimliklar`.  
> - `faolKategoriya` va `qidiruv` holatlari (`useState`) `App.jsx` da saqlansin va komponentlarga `props` orqali uzatilsin (`faolKategoriya`, `onKategoriyaTanlash`, `value`, `onChange`, `t`).  
> - `SearchBar` da qidiruv maydoni va matn borligida chiqadigan tozalash (`✕`) tugmasi bo'lsin. Ikkala filtr birgalikda ishlasin: mahsulot nomi tanlangan tilda (`UZ / RU / EN`) va kategoriya bo'yicha real vaqtda saralansin.
>
> **3) Uslub va cheklovlar:**  
> - Oq fon (`#ffffff`), to'q sariq (`#ea580c`) chegarali tugmalar; faol tugma to'q sariq fon va oq matn bilan ajralib tursin.  
> - Tugmalarda standart qora brauzer fokus ramkasi (`outline`) bo'lmasin — o'rniga yumshoq to'q sariq `:focus-visible` soya qo'yilsin.  
> - Telefonda tugmalar qatorga chiroyli o'ralib (`flex-wrap`) joylashsin.

---

### 2-bo'lim prompti: Taomlar grid va kartochka (`TaomlarGrid` + `FoodCard`)

> **1) Vazifa (nima qurish kerak):**  
> `teztaom` saytining Bosh sahifasi uchun fast-food mahsulotlarini ko'rsatadigan `TaomlarGrid` bo'limini va takrorlanadigan kartochka uchun alohida `FoodCard` komponentini (`src/components/TaomlarGrid.jsx`, `src/components/FoodCard.jsx`) qur. Milliy taomlar va salatlar qo'shma — faqat fast-food bo'lsin.
>
> **2) Tarkibi va texnik talablar (`map` + `props` + ma'lumot):**  
> - `App.jsx` da 12 ta fast-food mahsulotidan iborat `taomlar` massivi bo'lsin (`{ id, nom, narx, emoji, kategoriya, rasm }`): 3 ta Lavash, 4 ta Burger/Hot-Dog/Fri, 3 ta Pitsa, 2 ta Ichimlik.  
> - `TaomlarGrid` saralangan `taomlar` massivini `map()` bilan aylanib, har bir mahsulotni `FoodCard` komponentiga `props` orqali uzatib chizsin (`key={taom.id}`, `emoji`, `nom`, `narx`, `rasm`, `miqdor`, `onSavatga`, `t`).  
> - Har bir `FoodCard` da mahsulot rasmi (`object-fit: cover`), nomi (kichik emoji bilan), formatlangan narxi (`so'm`), savatga qo'shilgan soni ko'rsatkichi (badge) va «Savatga» tugmasi bo'lsin.  
> - Qidiruv yoki filtr natijasi bo'sh bo'lsa, tushunarli bo'sh holat xabari ko'rsatilsin.
>
> **3) Uslub va cheklovlar:**  
> - Oq fon (`#ffffff`), yumaloq burchakli kartochkalar (`border-radius: 16px`), yengil soya va hover'da rasmning silliq kattalashishi (`scale(1.06)`).  
> - «Savatga» tugmalari to'q sariq (`#ea580c`, hover `#c2410c`).  
> - Grid kompyuterda **4 ustun** (`repeat(4, 1fr)`), telefonda (`<= 768px`) **2 ustun** (`repeat(2, 1fr)`).

---

## 3. Qurilgan komponentlar va ishlash mantig'i

- **Alohida karta komponenti:** [`src/components/FoodCard.jsx`](src/components/FoodCard.jsx) — barcha fast-food kartochkalarini bir xil andozada `props` orqali chizadi.
- **`map()` bilan ro'yxat:** [`src/components/TaomlarGrid.jsx`](src/components/TaomlarGrid.jsx) — `taomlar.map((taom) => <FoodCard key={taom.id} ... />)`.
- **Ishlaydigan qidiruv va kategoriya filtri:** [`src/App.jsx`](src/App.jsx) — `useMemo` orqali `faolKategoriya` va `qidiruv` bo'yicha birgalikda saralaydi.
- **Jonli mahsulot rasmlari:** `src/assets/foods/` papkasida 11 ta studiyaviy fast-food rasmi (`ES import` bilan ulangan).
- **3 tilda tarjima:** [`src/data/translations.js`](src/data/translations.js) — `UZ`, `RU`, `EN`.

---

## 4. Tuzatuvchi promptlar (AI kamchiliklarini tuzatish uchun)

Qurish jarayonida uchragan muammolarni tuzatish uchun ishlatilgan aniq promptlar:

1. **Kategoriyalar tugmalari ishlamaganda:**
   > *"Kategoriyalar tugmalari bosilganda taomlar filtrlanmayapti. `faolKategoriya` holatini `App.jsx` ga ko'chir, `Kategoriyalar` komponentiga `props` orqali uzat va `taomlar` massivini `filter()` bilan saralab `TaomlarGrid` ga yubor. Faol tugmadagi qora brauzer fokus ramkasini olib tashlab, to'q sariq `:focus-visible` soya qo'sh."*

2. **Milliy taomlar aralashib qolganda va Footer takrorlanganda:**
   > *"Fast-foodlar orasidan milliy taomlarni (`Toshkent Oshi`) va `Sezar Salati` ni olib tashlab, faqat fast-food mahsulotlarini qoldir. `Footer` da takrorlangan sahifa havolalarini (`Bosh sahifa`, `Aksiyalar`, `Yetkazib berish`, `Biz haqimizda`, `Aloqa`) olib tashla — havolalar faqat `Navbar` da bo'lsin, `Footer` da esa faqat logo, mualliflik huquqi, manzil va telefon qolsin."*

3. **Rasmlar o'rniga faqat emoji bo'lganda:**
   > *"Emojilar o'rniga har bir fast-food uchun jonli va ishtahaochar studiyaviy rasmlar qo'y, `src/assets/foods/` dan ES import bilan `FoodCard` va `Hero` ga ula, hover'da silliq zoom effekti qo'sh."*

---

## 5. Loyihani ishga tushirish

```bash
npm install
npm run dev
```

Ishlab chiqarish (production) build:

```bash
npm run build
```

---

## 6. GitHub havolasi

- **Repository:** `https://github.com/<USERNAME>/<REPO_NAME>` *(o'zingizning GitHub repo havolangizni kiriting)*
