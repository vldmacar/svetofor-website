# 🛠️ Development Workflow - VS Code + GitHub + Vercel

## 📋 Комплетан Setup

### 1. Подешавање VS Code

#### Инсталација VS Code Extensions

Отвори VS Code и инсталирај следеће extensions:

1. **Vue Language Features (Volar)** - Обавезно за Vue 3
2. **Tailwind CSS IntelliSense** - Autocomplete за Tailwind
3. **Prettier** - Code formatting
4. **ESLint** - Linting
5. **Path Intellisense** - Autocomplete за путање
6. **Auto Rename Tag** - Аутоматски rename парова tagova

#### Quick Install (Terminal у VS Code):

```bash
code --install-extension Vue.volar
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
```

### 2. Клонирање и Setup Пројекта

```bash
# Клонирај репозиторијум
git clone https://github.com/ТВОЈ-USERNAME/svetofor-website.git
cd svetofor-website

# Инсталација dependencies
npm install

# Покретање dev сервера
npm run dev
```

Браузер: `http://localhost:3000`

### 3. VS Code Tips & Tricks

#### Корисни Shortcuts:

- `Ctrl + P` - Брзо отварање фајлова
- `Ctrl + Shift + P` - Command palette
- `Ctrl + B` - Toggle sidebar
- `Alt + ↑/↓` - Померање линије горе/доле
- `Ctrl + D` - Select next occurrence
- `Ctrl + /` - Toggle коментар
- `Alt + Click` - Multiple cursors

#### Split View за Development:

1. Лево: Vue компоненте
2. Десно: CSS/Tailwind
3. Доле: Integrated terminal

## 📁 Структура и организација

```
svetofor-modernized/
├── components/           # Reusable компоненте
│   ├── TheHeader.vue
│   └── TheFooter.vue
├── layouts/             # Layout темплејти
│   └── default.vue
├── pages/               # Странице (аутоматски routing)
│   └── uslovi-iznajmljivanja.vue
├── assets/              # Статички assets (CSS, imgs)
│   └── css/
│       └── main.css
└── public/              # Јавни фајлови
    └── images/
```

### Правила за називање:

- **Компоненте**: PascalCase (TheHeader.vue)
- **Странице**: kebab-case (uslovi-iznajmljivanja.vue)
- **CSS класе**: kebab-case (btn-primary)
- **JS функције**: camelCase (getUserData)

## 🔄 Git Workflow

### Свакодневни Workflow:

```bash
# 1. Провери на којој си grani
git branch

# 2. Увек почни са најновијом верзијом
git pull origin main

# 3. Направи нови feature branch
git checkout -b feature/nova-sekcija

# 4. Прави промене у VS Code...

# 5. Провери шта си променио
git status
git diff

# 6. Додај измене
git add .
# или за специфичне фајлове:
git add components/TheHeader.vue

# 7. Commit са јасном поруком
git commit -m "Додата нова секција у header"

# 8. Push на GitHub
git push origin feature/nova-sekcija

# 9. Направи Pull Request на GitHub.com
# 10. Merge након review
```

### Commit Messages Правила:

```bash
# ✅ Добри примери:
git commit -m "Додата контакт форма"
git commit -m "Исправљен bug у navigaciji"
git commit -m "Оптимизоване слике за mobile"

# ❌ Лоши примери:
git commit -m "update"
git commit -m "changes"
git commit -m "fix"
```

### Git Commands Cheat Sheet:

```bash
# Статус
git status                    # Провери промене
git log --oneline            # Види историју commits

# Branches
git branch                    # Види све branches
git branch -d feature/stari   # Обриши branch
git checkout -b feature/novi  # Направи и пребаци се на branch

# Undo Changes
git restore file.vue          # Врати фајл на last commit
git reset --soft HEAD~1       # Врати last commit (задржи changes)
git reset --hard HEAD~1       # Врати last commit (обриши changes) ⚠️

# Merge
git checkout main
git merge feature/nova        # Merguj feature branch

# Sync
git pull origin main          # Преузми најновије
git fetch --all              # Преузми све branches
```

## 🎨 Tailwind CSS Workflow

### IntelliSense у VS Code:

Када куцаш `class="`, аутоматски ће се појавити:
- Предлози класа
- Превиews боја
- Документација

### Најчешће класе:

```vue
<!-- Layout -->
<div class="container-custom">
<div class="flex justify-between items-center">
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">

<!-- Typography -->
<h1 class="text-3xl font-bold text-svetofor-dark">
<p class="text-lg text-gray-600">

<!-- Spacing -->
<div class="p-6 m-4">              <!-- padding, margin -->
<div class="px-4 py-2">            <!-- horizontal, vertical -->
<div class="mt-8 mb-4">            <!-- margin top, bottom -->

<!-- Colors -->
<div class="bg-svetofor-primary text-white">
<div class="bg-gray-50 hover:bg-gray-100">

<!-- Effects -->
<div class="shadow-lg hover:shadow-xl transition-all duration-300">
<div class="rounded-lg opacity-90">
```

### Custom Tailwind Utilities:

У `tailwind.config.js` дефинисали смо:
```javascript
colors: {
  svetofor: {
    primary: '#E30613',   // Црвена
    secondary: '#FFD100', // Жута
  }
}
```

Користи као: `bg-svetofor-primary`, `text-svetofor-secondary`

## 🧩 Component Development

### Kreiranje nove komponente:

```bash
# 1. Направи фајл у components/
touch components/ContactForm.vue
```

```vue
<!-- 2. Basic structure -->
<template>
  <div class="contact-form">
    <!-- HTML -->
  </div>
</template>

<script setup>
// JavaScript логика
const email = ref('')
</script>

<style scoped>
/* Component-specific CSS */
</style>
```

```vue
<!-- 3. Користи у страници -->
<template>
  <div>
    <ContactForm />
  </div>
</template>
```

### Props и Events:

```vue
<!-- Parent Component -->
<ContactForm 
  :title="formTitle" 
  @submit="handleSubmit"
/>

<!-- ContactForm.vue -->
<script setup>
const props = defineProps({
  title: String
})

const emit = defineEmits(['submit'])

const handleClick = () => {
  emit('submit', formData)
}
</script>
```

## 🧪 Testing Locally

```bash
# Development mode (hot reload)
npm run dev

# Production build test
npm run build
npm run preview

# Провери на различитим devices у браузеру
# Chrome DevTools: F12 → Device toolbar (Ctrl+Shift+M)
```

### Browser Testing Checklist:

- [ ] Desktop: Chrome, Firefox, Safari
- [ ] Mobile: Android Chrome, iOS Safari
- [ ] Tablet: iPad, Android tablet
- [ ] Проверите mobile menu
- [ ] Проверите форме
- [ ] Проверите линкове
- [ ] Проверите слике

## 🚀 Deployment Workflow

### Аутоматски Deployment (Vercel):

```bash
# 1. Направи changes локално
# 2. Commit и push на GitHub
git add .
git commit -m "Додата нова функција"
git push origin main

# 3. Vercel аутоматски детектује push
# 4. Build и deployment за ~2-3 минута
# 5. Провери на production URL-у
```

### Manual Deployment (ако треба):

```bash
# Vercel CLI
vercel --prod
```

## 🐛 Debugging

### Vue DevTools:

1. Инсталирај [Vue DevTools Chrome Extension](https://chrome.google.com/webstore/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
2. F12 → Vue tab
3. Inspection компоненти, state, events

### Console Logging:

```vue
<script setup>
const data = ref([])

// Debug
console.log('Data:', data.value)
console.table(data.value)

// Better debugging
const handleClick = () => {
  debugger // Pause овде
  // ...
}
</script>
```

### Common Issues:

**Issue**: Changes не виде у браузеру
**Fix**: 
```bash
# Clear cache и hard reload
Ctrl + Shift + R

# Или restart dev server
npm run dev
```

**Issue**: Tailwind класе не раде
**Fix**:
```bash
# Proveri tailwind.config.js content paths
# Restart dev server
```

**Issue**: Component не компајлује
**Fix**:
- Провери syntax errors
- Провери `<script setup>` vs `<script>`
- Провери imports

## 📊 Performance Optimization

### Пре deployment checklist:

```bash
# 1. Оптимизуј слике
# - Користи WebP format
# - Compress са TinyPNG или ImageOptim
# - Max width: 1920px за hero images

# 2. Провери bundle size
npm run build
# Погледај .output folder size

# 3. Lighthouse test
# Chrome DevTools → Lighthouse → Generate report
# Target: 90+ score
```

## 🎯 Quick Reference

### Често коришћене commands:

```bash
npm run dev          # Start development
npm run build        # Production build
npm run preview      # Preview build
git status          # Check changes
git add .           # Stage all
git commit -m ""    # Commit
git push            # Push to GitHub
vercel --prod       # Deploy to Vercel
```

### Важни фајлови:

- `nuxt.config.ts` - Nuxt конфигурација
- `tailwind.config.js` - Tailwind конфигурација
- `package.json` - Dependencies
- `.gitignore` - Ignoriši фајлове
- `README.md` - Документација

## 📚 Ресурси

- [Nuxt 3 Docs](https://nuxt.com/docs)
- [Vue 3 Docs](https://vuejs.org/guide/introduction.html)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

## 💡 Pro Tips

1. **Користи VS Code snippets** за брже кодирање
2. **Commit често** - мале, јасне промене
3. **Тестирај на mobile** пре push-а
4. **Користи Git branches** за велике feature-е
5. **Документуј комплексан код** са коментарима
6. **Follow Tailwind utilities** уместо custom CSS
7. **Користи TypeScript** за type safety
8. **Optimize слике** пре upload-а
