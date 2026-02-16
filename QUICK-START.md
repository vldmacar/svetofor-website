# ⚡ QUICK START GUIDE

## 🚀 Брзо покретање за VS Code, GitHub и Vercel

### 1️⃣ ОТВАРАЊЕ У VS CODE (2 минута)

```bash
# Отвори VS Code у пројекту
cd svetofor-modernized
code .

# Инсталирај препоручене VS Code extensions
# VS Code ће аутоматски питати да ли желиш да инсталираш препоручене extensions
# Кликни "Install All"

# Инсталирај dependencies
npm install

# Покрени development server
npm run dev
```

✅ Отвори браузер: `http://localhost:3000`

---

### 2️⃣ PUSH НА GITHUB (5 минута)

```bash
# У VS Code terminal:

# Иницијализуј Git
git init

# Додај све фајлове
git add .

# Направи први commit
git commit -m "Initial commit - Svetofor modernized website"

# Направи нови репозиторијум на GitHub.com
# Затим:
git remote add origin https://github.com/ТВОЈ-USERNAME/svetofor-website.git
git branch -M main
git push -u origin main
```

✅ Провери на GitHub.com да ли су фајлови uploadovani

---

### 3️⃣ DEPLOY НА VERCEL (3 минута)

#### Опција A: Преко Dashboard (најлакше)

1. Иди на **https://vercel.com**
2. Sign up са GitHub налогом (ако немаш)
3. Кликни **"Add New Project"**
4. Изабери **svetofor-website** репозиторијум
5. Кликни **"Deploy"**
6. Сачекај 2-3 минута
7. **Готово!** 🎉

#### Опција B: Преко CLI (за напредне)

```bash
# Инсталирај Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

✅ Твој сајт је live на `https://твој-пројекат.vercel.app`

---

## 📝 КРАТКА КОМАНДА ЛИСТА

### Развој:
```bash
npm run dev          # Покрени локално
npm run build        # Build за production
npm run preview      # Preview production build
```

### Git:
```bash
git status           # Провери промене
git add .            # Додај све
git commit -m "..."  # Commit
git push            # Push на GitHub
```

### Vercel:
```bash
vercel              # Deploy preview
vercel --prod       # Deploy production
```

---

## 🎯 ПРВА ТРИ ЗАДАТКА

### 1. Додај слике
Замени placeholder слике у `/public/images/`:
- `svetofor-logo.svg`
- `store-surdulica.jpg`
- `store-novi-pazar.jpg`

### 2. Тестирај на mobile
- Chrome DevTools (F12)
- Device toolbar (Ctrl + Shift + M)
- Тестирај iPhone, Android

### 3. Customize боје
У `tailwind.config.js`:
```javascript
colors: {
  svetofor: {
    primary: '#E30613',   // Твоја црвена
    secondary: '#FFD100', // Твоја жута
  }
}
```

---

## 📞 ЗА ПОМОЋ

- **Документација**: Погледај `README.md`
- **Workflow**: Погледај `WORKFLOW.md`
- **Deploy**: Погледај `DEPLOYMENT.md`

---

## ✅ CHECKLIST ЗА ПРВИ DAN

- [ ] VS Code отворен
- [ ] Extensions инсталирани
- [ ] `npm install` урађен
- [ ] `npm run dev` ради
- [ ] Сајт отворен у браузеру
- [ ] Git repository креиран
- [ ] Pushed на GitHub
- [ ] Deployed на Vercel
- [ ] Тестирано на mobile

**Све ово може да се уради за 15-20 минута!**

---

## 🎨 БРЗЕ ИЗМЕНЕ

### Промени наслов:
`pages/uslovi-iznajmljivanja.vue` → линија 6-8

### Промени боју:
`tailwind.config.js` → линија 11-13

### Додај нову страницу:
```bash
# Креирај нови фајл
touch pages/kontakt.vue

# Аутоматски креира се route: /kontakt
```

### Промени header линкове:
`components/TheHeader.vue` → линија 74-82

---

**Срећно! 🚀**
