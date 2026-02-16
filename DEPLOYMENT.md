# 🚀 Deployment Guide - Svetofor Website

## GitHub Setup

### 1. Креирање GitHub Репозиторијума

```bash
# У локалном директоријуму пројекта
git init
git add .
git commit -m "Initial commit - Svetofor modernized website"

# Креирај нови репозиторијум на GitHub.com
# Затим повежи локални са remote репозиторијумом

git remote add origin https://github.com/ТВОЈ-USERNAME/svetofor-website.git
git branch -M main
git push -u origin main
```

### 2. Branch Стратегија (опционо али препоручено)

```bash
# Направи development branch
git checkout -b development

# Направи feature branch
git checkout -b feature/nova-funkcionalnost

# Када завршиш, merge у development
git checkout development
git merge feature/nova-funkcionalnost

# Када је спремно за production, merge у main
git checkout main
git merge development
git push
```

## Vercel Deployment

### Метода 1: Преко Vercel Dashboard (најлакше)

1. **Иди на [Vercel Dashboard](https://vercel.com)**
   - Ако немаш налог, направи га (бесплатно)
   - Можеш користити GitHub login

2. **Import пројекта**
   - Кликни "Add New Project"
   - Кликни "Import Git Repository"
   - Одабери свој GitHub репозиторијум

3. **Конфигурација**
   - Framework Preset: **Nuxt.js** (Vercel аутоматски детектује)
   - Build Command: `npm run build` (аутоматски)
   - Output Directory: `.output` (аутоматски)
   - Install Command: `npm install` (аутоматски)

4. **Environment Variables** (ако их имаш)
   - Кликни "Environment Variables"
   - Додај све варијабле из `.env` фајла

5. **Deploy**
   - Кликни "Deploy"
   - Сачекај 2-3 минута
   - Готово! 🎉

### Метода 2: Преко Vercel CLI

```bash
# Инсталација Vercel CLI
npm i -g vercel

# Login у Vercel
vercel login

# Deploy (прво питања за setup)
vercel

# Production deploy
vercel --prod
```

### Аутоматски Deployments

Када повежеш GitHub са Vercel:
- Сваки `git push` на `main` branch → Production deploy
- Сваки `git push` на други branch → Preview deploy
- Свака PR → Preview deploy са linком у PR-у

## Custom Domain

### На Vercel Dashboard:

1. Иди на Settings → Domains
2. Додај свој домен (нпр. `svetofor.rs`)
3. Подеси DNS records код свог domain провајдера:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

4. Сачекај до 48h за DNS propagation (обично 15-30 мин)

## Environment Variables (пример)

У Vercel Dashboard → Settings → Environment Variables:

```
NUXT_PUBLIC_API_BASE=https://api.svetofor.rs
NUXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NUXT_PUBLIC_CONTACT_EMAIL=razvitije.svetofor@gmail.com
```

## Continuous Deployment Workflow

```bash
# Локални development
git checkout development
# ... праве промене ...
git add .
git commit -m "Додата нова функционалност"
git push origin development

# Vercel ће креирати preview deployment
# Провери preview link у Vercel Dashboard

# Када је све ОК, merge у main
git checkout main
git merge development
git push origin main

# Vercel аутоматски deployuje на production
```

## Rollback (враћање на претходну верзију)

На Vercel Dashboard:
1. Deployments → Изабери ранији deployment
2. Кликни три тачкице → "Promote to Production"
3. Потврди

## Performance Optimization Checklist

- [ ] Compress слике пре upload-а
- [ ] Enable Vercel Analytics
- [ ] Enable Vercel Speed Insights
- [ ] Подеси кеширање
- [ ] Тестирај на Lighthouse
- [ ] Провери mobile перформансе

## Monitoring

Vercel аутоматски пружа:
- **Analytics**: Број посета, извори саобраћаја
- **Speed Insights**: Core Web Vitals
- **Real-time logs**: За debugging

## Troubleshooting

### Build Error на Vercel

```bash
# Локално тестирај production build
npm run build
npm run preview

# Ако ради локално али не на Vercel:
# 1. Провери Node.js верзију у package.json
# 2. Провери environment variables
# 3. Погледај Vercel build logs
```

### Preview не ради

```bash
# Очисти cache
vercel --force

# Или на Dashboard:
# Settings → Clear Build Cache and Redeploy
```

## Security

- ✅ HTTPS аутоматски enabled
- ✅ Додај security headers у `nuxt.config.ts`
- ✅ Environment variables за sensitive data
- ✅ Не commituj `.env` фајлове

## Costs

- **Vercel Free Tier:**
  - ✅ Unlimited deployments
  - ✅ 100GB bandwidth/месечно
  - ✅ SSL сертификат
  - ✅ Preview deployments
  - ✅ 1 team member

## Helpful Commands

```bash
# Тестирај локално као production
npm run build && npm run preview

# Провери Vercel status
vercel ls

# Погледај live deployment URL
vercel inspect [deployment-url]

# Повуци environment variables
vercel env pull
```

## Next Steps After Deployment

1. ✅ Провери домен у браузеру
2. ✅ Тестирај на mobile
3. ✅ Тестирај све линкове
4. ✅ Провери Google Search Console
5. ✅ Submituj sitemap
6. ✅ Подеси Google Analytics

## Support

- Vercel Docs: https://vercel.com/docs
- Nuxt Docs: https://nuxt.com/docs
- GitHub Issues: За bug reports
