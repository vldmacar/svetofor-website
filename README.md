# Светофор - Модернизовани Веб Сајт

Модерна Nuxt 3 / Vue 3 апликација за Светофор са фокусом на страницу услова изнајмљивања простора.

## 🚀 Технологије

- **Nuxt 3** - Vue framework за production
- **Vue 3** - Composition API
- **Tailwind CSS** - Модеран utility-first CSS framework
- **TypeScript** - За type safety

## 📋 Карактеристике

- ✅ Модеран, чист дизајн инспирисан Maxi.rs
- ✅ Потпуно респонзиван (mobile-first)
- ✅ Оптимизован за перформансе
- ✅ SEO optimizovan
- ✅ Sticky header навигација
- ✅ Анимације и transitions
- ✅ Компонентна архитектура

## 🛠️ Инсталација и покретање

### Предуслови

- Node.js 18+ или новији
- npm или yarn

### Локално покретање

```bash
# Клонирање и улазак у директоријум
cd svetofor-modernized

# Инсталација зависности
npm install

# Покретање development сервера
npm run dev
```

Апликација ће бити доступна на `http://localhost:3000`

## 📦 Production Build

```bash
# Генерисање production build-а
npm run build

# Preview production build-а
npm run preview

# Генерисање статичких фајлова за hosting
npm run generate
```

## 🚢 Deployment на Vercel

### Преко GitHub-а (препоручено)

1. Push кода на GitHub репозиторијум
2. Иди на [Vercel Dashboard](https://vercel.com)
3. Кликни "Add New Project"
4. Импортуј GitHub репозиторијум
5. Vercel ће аутоматски детектовати Nuxt 3
6. Кликни "Deploy"

### Преко Vercel CLI

```bash
# Инсталација Vercel CLI (ако већ није инсталиран)
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

## 📁 Структура пројекта

```
svetofor-modernized/
├── assets/
│   └── css/
│       └── main.css          # Главни CSS фајл са Tailwind директивама
├── components/
│   ├── TheHeader.vue         # Header компонента
│   └── TheFooter.vue         # Footer компонента
├── layouts/
│   └── default.vue           # Главни layout
├── pages/
│   └── uslovi-iznajmljivanja.vue  # Главна страница
├── public/
│   └── images/               # Слике и assets
├── app.vue                   # Главна app компонента
├── nuxt.config.ts           # Nuxt конфигурација
├── tailwind.config.js       # Tailwind конфигурација
└── package.json             # Dependencies
```

## 🎨 Дизајн систем

### Боје

```css
- Primary Red: #E30613
- Secondary Yellow: #FFD100
- Dark: #1a1a1a
- Gray scale: 50-900
```

### Компоненте

- **Header**: Sticky навигација са mobile menu
- **Footer**: Multi-column layout са линковима и информацијама
- **Card**: Универзална картица компонента
- **Buttons**: Primary и Secondary варијанте

## 🔧 Конфигурација

### Enviroment Variables

Креирај `.env` фајл у root директоријуму:

```env
# API URLs (пример)
NUXT_PUBLIC_API_BASE=https://api.svetofor.rs

# Google Analytics (опционо)
NUXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Додавање нових страница

1. Креирај нови Vue фајл у `pages/` директоријуму
2. Nuxt аутоматски креира рутe
3. Пример: `pages/kontakt.vue` → `/kontakt`

## 📱 Респонзивност

Breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ⚡ Перформансе

- Lazy loading слика
- Code splitting
- Минимизација CSS/JS
- Оптимизоване анимације
- Lighthouse Score: 90+

## 🔍 SEO

- Meta tags
- Open Graph tags
- Structured data
- Sitemap генерација
- robots.txt

## 📞 Контакт и подршка

За питања и подршку:
- Email: razvitije.svetofor@gmail.com
- GitHub Issues: [Link]

## 📄 Лиценца

© 2024 Светофор. Сва права задржана.

## 🙏 Credits

Дизајн инспирисан: [Maxi.rs](https://www.maxi.rs)
Developed by: Lajka Agency
