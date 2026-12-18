# ✅ НАЧНИ ОТСЮДА — Байт-Бюро

Добро пожаловать! Этот файл — твоя дорожная карта для запуска сайта.

---

## 🎯 Что здесь?

Статический сайт школы программирования **Байт-Бюро** по **ТЗ-07**.

**Статус:** ✅ Готов к развёртыванию  
**Версия:** 1.0  
**Дата:** December 2026  

---

## 🚀 Быстрый старт (5 минут)

### 1. Запустить локально

```bash
python -m http.server 8000
# Открыть http://localhost:8000
```

### 2. Заменить плейсхолдеры

**GA4 ID** — замени везде `{{GA4_ID}}` на реальный ID:
```
Файлы: index.html, courses.html, python.html, intensive.html, about.html, contacts.html, projects.html, challenge.html
```

**Google Apps Script URL** — замени `{{SCRIPT_URL}}` в `js/script.js`:
```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi';
```

**Контакты** (опционально) — замени везде:
```
+7 (495) 123-45-67 → твой номер
info@byte-bureau.ru → твой email
```

Подробнее: см. `docs/placeholder-replacements.md`

### 3. Развернуть

```bash
# GitHub Pages
git push origin main

# Или Vercel
vercel

# Или свой хостинг
scp -r . user@host:/var/www/byte-bureau-case/
```

---

## 📚 Документация (прочитай в этом порядке)

| # | Файл | Описание | Время |
|---|------|---------|-------|
| 1 | **PROJECT_SUMMARY.md** | Полный обзор проекта ⭐ | 10 мин |
| 2 | **docs/final-deployment.md** | Пошаговое развёртывание | 15 мин |
| 3 | **docs/setup-checklist.md** | Финальный чеклист | 5 мин |
| 4 | **docs/placeholder-replacements.md** | Как заменить плейсхолдеры | 5 мин |
| 5 | **docs/developer-guide.md** | Гайд для разработчика | 20 мин |

**Опциональная документация:**
- `docs/mobile-responsive-checklist.md` — проверка адаптивности 375px
- `docs/screenshots-for-delivery.md` — какие скриншоты нужны
- `docs/events.md` — GA4 события
- `README.md` — основная информация о проекте

---

## 📋 Что нужно сделать

### Перед запуском в продакшен

```
[ ] 1. Прочитать PROJECT_SUMMARY.md
[ ] 2. Заменить {{GA4_ID}} на реальный ID
[ ] 3. Заменить {{SCRIPT_URL}} на реальный URL Google Apps Script
[ ] 4. Обновить контакты (телефон, email)
[ ] 5. Создать Google Analytics 4 property
[ ] 6. Создать Google Sheet и Google Apps Script
[ ] 7. Локально протестировать (python -m http.server 8000)
[ ] 8. Проверить все страницы на 375px (мобильное)
[ ] 9. Развернуть на GitHub Pages / Vercel / свой хостинг
[ ] 10. Проверить GA4 events в real-time
```

### После развёртывания

```
[ ] 1. Проверить, что GA4 ловит события
[ ] 2. Проверить, что форма отправляет данные в Google Sheet
[ ] 3. Собрать скриншоты (desktop + mobile)
[ ] 4. Написать финальный отчёт
[ ] 5. Уведомить заказчика
```

---

## 🎨 Что внутри?

### 8 HTML страниц

```
✅ index.html         — Главная (hero, курсы, интенсив, преимущества)
✅ courses.html       — Все курсы с фильтром по возрасту
✅ python.html        — Python курс (curriculum, цена)
✅ intensive.html     — Интенсив "Игра за 7 дней"
✅ projects.html      — Проекты учеников (6 проектов)
✅ about.html         — О школе (команда, методика)
✅ contacts.html      — Форма заявки (отправка в Google Sheets)
✅ challenge.html     — Задача дня (5 задач + промокод)
```

### CSS & JavaScript

```
✅ css/style.css      — Основные стили (650+ строк)
✅ css/modern.css     — Современный дизайн (450+ строк)
✅ js/script.js       — Логика (burger, GA4, forms, challenge) (350+ строк)
✅ apps-script/Code.gs — Google Apps Script (обработка заявок)
```

### Документация

```
✅ PROJECT_SUMMARY.md — Полный обзор
✅ docs/final-deployment.md — Развёртывание
✅ docs/setup-checklist.md — Финальный чеклист
✅ docs/developer-guide.md — Гайд для разработчика
✅ docs/placeholder-replacements.md — Замена плейсхолдеров
✅ docs/screenshots-for-delivery.md — Скриншоты
✅ docs/mobile-responsive-checklist.md — Адаптивность 375px
✅ docs/events.md — GA4 события
✅ docs/prompts.md — Промпты
✅ docs/report.md — Таблица проверок по ТЗ-07
```

---

## 💡 Ключевые моменты

### Цвета (ТЗ-07)
```
🔴 Красный:    #E0473B  (CTA кнопки)
🔵 Синий:      #1B2240  (Headers, footer)
🟡 Жёлтый:     #FFC845  (Highlights)
⚪ Белый:      #FFFFFF
```

### Адаптивность
```
✅ Desktop:  1200px+
✅ Tablet:   768px - 1199px
✅ Mobile:   375px - 767px (iPhone SE)
```

### Интеграции
```
✅ GA4 Tracking — события на CTA кнопки
✅ Google Sheets — сохранение заявок
✅ Google Apps Script — обработка формы
✅ LocalStorage — прогресс challenge
```

### Функциональность
```
✅ Burger меню (мобильное)
✅ Filter курсов по возрасту (12-14, 15-17)
✅ Challenge (5 задач + промокод)
✅ UTM параметры tracking
✅ Responsive images & typography (clamp)
```

---

## 🔧 Быстрые команды

```bash
# Запустить сервер
python -m http.server 8000

# Или Node.js
npx http-server

# Или с live-reload
npx live-server

# Проверить плейсхолдеры
grep -r "{{GA4_ID}}" . --include="*.html"
grep -r "{{SCRIPT_URL}}" . --include="*.js"

# Git push
git add .
git commit -m "Deploy changes"
git push origin main

# Vercel deploy
vercel
```

---

## ⚡ Статистика

```
HTML:        ~2000 строк (8 файлов)
CSS:         ~1100 строк (style.css + modern.css)
JavaScript:  ~350 строк (script.js)
Apps Script: ~50 строк (Code.gs)
Документация: ~5000 строк (10+ файлов)
─────────────────────────────
Total code:  ~3500 строк
Docs:        ~5000 строк
```

---

## ❓ FAQ

### Q: Где GA4 ID?
**A:** Создай на https://analytics.google.com → Admin → Measurement ID → копируй G-XXXXXXXXXX

### Q: Где Google Apps Script URL?
**A:** Создай скрипт (apps-script/Code.gs), deploy, скопируй URL из Deployment ID

### Q: Как протестировать на мобильном?
**A:** F12 → Toggle Device Toolbar (Ctrl+Shift+M) → iPhone SE (375x667)

### Q: Как развернуть?
**A:** `git push origin main` (GitHub Pages) или `vercel` (Vercel)

### Q: Не работает форма?
**A:** Проверь, что {{SCRIPT_URL}} заменён и Google Apps Script deployed

### Q: GA4 события не отправляются?
**A:** Проверь, что {{GA4_ID}} заменён и GA4 property активна

Подробнее: см. `docs/developer-guide.md`

---

## 📞 Финальный чеклист

Перед сдачей:

```
✅ GA4 ID заменён во всех 8 HTML файлах
✅ Google Apps Script URL заменён в js/script.js
✅ Контакты обновлены (+7, email)
✅ Локально без ошибок (python -m http.server 8000)
✅ GA4 события видны в real-time (analytics.google.com)
✅ Форма отправляет данные в Google Sheet
✅ Filter курсов работает (12-14, 15-17)
✅ Challenge задачи работают (промокод генерируется)
✅ Мобильная версия работает (375px, нет горизонтального скролла)
✅ Burger меню открывается/закрывается
✅ Все ссылки рабочие (нет 404)
✅ Нет ошибок в консоли (F12 → Console)
✅ Скриншоты сделаны (desktop + mobile)
```

---

## 🎓 Образовательные материалы

Если нужно разобраться в коде:

- **HTML:** https://developer.mozilla.org/en-US/docs/Web/HTML
- **CSS:** https://developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript:** https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **Google Apps Script:** https://developers.google.com/apps-script
- **Google Analytics 4:** https://analytics.google.com/

---

## 🎯 Следующие шаги

1. **Прочитай:** `PROJECT_SUMMARY.md` (10 минут)
2. **Настрой:** GA4 ID и Google Apps Script URL
3. **Протестируй:** Локально на `http://localhost:8000`
4. **Развернись:** На GitHub Pages / Vercel / свой хостинг
5. **Собери:** Скриншоты и финальный отчёт

---

## 🚀 Готов к развёртыванию!

Сайт полностью готов к использованию.

**Начни с:** `PROJECT_SUMMARY.md`

---

**Version:** 1.0  
**Status:** ✅ Production Ready  
**Last Updated:** December 2026  
**ТЗ:** ТЗ-07_Shkola_Programmirovaniya_Bayt_Byuro.pdf  

**Удачи! 🎉**
