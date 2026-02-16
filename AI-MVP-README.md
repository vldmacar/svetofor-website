# 🤖 AI Chat Assistant MVP - Документација

## 📋 Шта је додато

### ✨ Нове компоненте:
1. **ChatWidget.vue** - AI chat интерфејс
2. **server/api/chat.post.js** - Backend API за одговоре

---

## 🎯 Могућности MVP верзије:

### Питања на која одговара:

✅ **Локације продавница**
- "Где је најближа продавница?"
- "Локације у Београду"
- "Продавнице у Новом Саду"

✅ **Радно време**
- "Радно време продавница"
- "Кад сте отворени?"
- "Да ли радите викендом?"

✅ **Посао / Каријера**
- "Слободне позиције"
- "Како да се запослим?"
- "Које позиције су отворене?"

✅ **Добављачи**
- "Услови за добављаче"
- "Како да постанем добављач?"
- "Контакт за добављаче"

✅ **Цене**
- "Које су ваше цене?"
- "Да ли имате попусте?"

✅ **Општe информације**
- "О Светофору"
- "Контакт информације"

---

## 🎨 Дизајн:

### Chat Button:
- Floating button доле десно
- Svetofor црвени градијент
- Notification badge за нове поруке
- Hover ефекти

### Chat Window:
- 400px × 600px
- Svetofor брендирање
- Typing indicators
- Quick action buttons
- Scroll to bottom
- Responsive на mobile

---

## 🔧 Како функционише (MVP):

### Тренутно:
```
User пита → API prima pitanje → Keyword detection → Smart response
```

**Keyword matching:**
- Препознаје кључне речи (продавница, посао, добављач...)
- Враћа pre-defined одговоре
- Брзо и без трошкова

### Следећа фаза (Claude AI):
```
User пита → API → Claude API → Разуме контекст → Персонализован одговор
```

**Са Claude API:**
- Разуме сложена питања
- Памти контекст конверзације
- Флексибилнији одговори
- Више intelligence

---

## 💰 Трошкови:

### MVP (Тренутно):
- **Развој:** Урађено ✅
- **Hosting:** €0 (Vercel free tier)
- **Месечно:** €0

### Upgrade на Claude AI:
- **Setup:** €300-500 (интеграција)
- **API calls:** €20-50/месец (зависи од traffica)
- **Maintenance:** €50/месец

---

## 📈 Следећи кораци:

### Фаза 1: Testing (2 недеље)
- [ ] Deploy на Vercel
- [ ] Тестирај са правим корисницима
- [ ] Прикупи feedback
- [ ] Анализирај најчешћа питања

### Фаза 2: AI Upgrade (1 месец)
- [ ] Интегриши Claude API
- [ ] Додај контекст memory
- [ ] Персонализација одговора
- [ ] Анализа sentiment-а

### Фаза 3: Advanced Features (2-3 месеца)
- [ ] Supabase database
- [ ] Real-time store updates
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Voice support

---

## 🚀 Deploy:

```bash
# Pushuj на GitHub
git add .
git commit -m "Added AI chat MVP"
git push origin main

# Deploy на Vercel
# Chat widget ће аутоматски радити!
```

---

## 🧪 Тестирање:

### Пробај ова питања:

```
✅ "Где је најближа продавница у Београду?"
✅ "Радно време продавница"
✅ "Како да постанем добављач?"
✅ "Слободне позиције"
✅ "Контакт информације"
✅ "О Светофору"
```

---

## 🎓 Како променити одговоре:

### Отвори: `server/api/chat.post.js`

```javascript
// Додај нови keyword:
else if (userMessage.includes('ТВОЈ_KEYWORD')) {
  response = `Твој одговор овде`
}

// Додај нову локацију:
const storesData = {
  beograd: ['Адреса 1', 'Адреса 2'],
  novigrad: ['Нова адреса']  // ← додај
}
```

---

## 📊 Metrics за праћење:

1. **Број конверзација**
2. **Најчешћа питања**
3. **Response time**
4. **User satisfaction**
5. **Conversion rate** (посете → контакт)

---

## 💡 Tips:

### За боље одговоре:
- Користи емоје (📍🕐💼)
- Кратки, јасни одговори
- Увек понуди help
- Додај CTA (call to action)

### За бољу UX:
- Брзо учитавање
- Smooth анимације
- Mobile optimized
- Јасна navigation

---

## 🐛 Troubleshooting:

**Chat se ne otvara?**
- Провери да ли је `ChatWidget` у `layouts/default.vue`
- Провери browser console за errors

**API не ради?**
- Провери `server/api/chat.post.js` path
- Рестартуј dev server: `npm run dev`

**Одговори нису релевантни?**
- Додај више keywords у API
- Unesi sve варијације питања

---

## 📞 Support:

Ако треба помоћ:
1. Проверите документацију
2. Проверите GitHub issues
3. Контактирајте dev team

---

**Уживајте у MVP AI асистенту! 🚀**
