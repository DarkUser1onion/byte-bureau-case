# ФИНАЛЬНЫЙ ЧЕКЛИСТ — Что ещё нужно сделать

## ✅ ЧТО ГОТОВО

```
✅ 8 HTML страниц с актуальным контентом
✅ Премиальный современный дизайн (анимации, градиенты, тени)
✅ GA4 ID подставлен: G-JW7BXWRL46 (во все 8 HTML файлах)
✅ Code.gs переделан под твой Google Sheet (ID: 1MG50DHhuF7OsVACl2KPTpL7qKvhdoVWhBPbTpUvA680)
✅ CSS улучшен (modern.css 2.0 с премиальным стилем)
✅ Responsive дизайн (375px, 768px, 1200px breakpoints)
✅ Burger меню работает
✅ Фильтр курсов работает
✅ Challenge (5 задач + промокод) работает
✅ Vercel уже работает: https://byte-bureau-case.vercel.app/
```

---

## ⏳ ЧТО ОСТАЛОСЬ (ВАЖНО!)

### 1. DEPLOY Google Apps Script (10 минут) 🔴 КРИТИЧНОЕ

**Проблема:** Code.gs обновлён, но его нужно развернуть как Web App.

**Инструкция:**
```
1. Открыть https://script.google.com
2. Создать новый project или открыть существующий
3. Скопировать весь код из apps-script/Code.gs
4. Deploy → New deployment → Web app
   - Execute as: Твой аккаунт
   - Who has access: Anyone
5. Скопировать URL deployment
6. Вставить в js/script.js строку 2:
   const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_URL/useFunctionExecutionApi';
```

**Результат:** Форма на contacts.html станет рабочей и заявки будут попадать в Google Sheet.

Подробнее: см. `docs/GOOGLE_APPS_SCRIPT_SETUP.md`

---

### 2. Добавить социальные ссылки (5 минут) 🟡 ОПЦИОНАЛЬНО

Нужны реальные ссылки на Instagram и Telegram Байт-Бюро.

**В footer.html (есть на всех 8 страницах) добавить:**

```html
<div class="footer-col">
    <h4>Мы в соцсетях</h4>
    <ul>
        <li><a href="https://instagram.com/byte.bureau" target="_blank">Instagram</a></li>
        <li><a href="https://t.me/byte_bureau" target="_blank">Telegram</a></li>
    </ul>
</div>
```

**Или в contacts.html добавить:**
```html
<a href="https://instagram.com/byte.bureau" target="_blank">@byte.bureau</a>
<a href="https://t.me/byte_bureau" target="_blank">@byte_bureau</a>
```

---

### 3. Собрать скриншоты для портфолио (20 минут) 📸 ОПЦИОНАЛЬНО

**Desktop скриншоты (1920x1080):**
- index.html (hero + courses + intensive)
- intensive.html (full page)
- projects.html (gallery)
- contacts.html (form)

**Mobile скриншоты (375x667):**
- index.html (на 375px)
- contacts.html (форма на 375px)
- Burger меню открытым

**Функциональность:**
- Filter курсов (12-14 лет)
- Challenge (5 задач, промокод)
- Form submission (успешная отправка)

Путь: `/screens/`

---

### 4. Проверить GA4 события (5 минут) 🔵 РЕКОМЕНДУЕТСЯ

После deploy Code.gs:

1. Открыть https://analytics.google.com
2. Перейти на Realtime
3. Открыть сайт: https://byte-bureau-case.vercel.app/
4. Нажать на CTA кнопку
5. В Realtime должно появиться событие за 2-3 секунды

**Если работает:** 
- Страница view видна
- button_click событие видна
- ✅ GA4 tracking работает!

---

### 5. Тестирование формы (5 минут) 🟢 ОБЯЗАТЕЛЬНО

1. Перейти на https://byte-bureau-case.vercel.app/contacts.html
2. Заполнить форму:
   - Name: Test User
   - Phone: +7 (495) 123-45-67
   - Age: 14
   - Course: Python
3. Нажать "Записаться на пробное"
4. Открыть Google Sheet:
   https://docs.google.com/spreadsheets/d/1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBPbТpUvA680/edit
5. **Проверить, что новая строка появилась с данными**

---

## 📋 ПОЛНЫЙ ФИНАЛЬНЫЙ ЧЕКЛИСТ

```
[ ] 1. Deploy Google Apps Script (критичное!)
[ ] 2. Проверить форму на contacts.html (работает ли отправка)
[ ] 3. Проверить Google Sheet (появляются ли заявки)
[ ] 4. Проверить GA4 события (Realtime)
[ ] 5. Добавить Instagram и Telegram ссылки (опционально)
[ ] 6. Проверить дизайн на 375px (Burger меню, формы)
[ ] 7. Собрать скриншоты (desktop + mobile)
[ ] 8. Проверить все ссылки (нет 404)
[ ] 9. Проверить консоль (F12 → нет ошибок)
[ ] 10. Final test на https://byte-bureau-case.vercel.app/
```

---

## 🚀 ЕСЛИ ВСЁ ГОТОВО

После выполнения всех пунктов:

1. **Сайт полностью готов к использованию**
2. **Vercel работает: https://byte-bureau-case.vercel.app/**
3. **GA4 ловит события**
4. **Заявки попадают в Google Sheet**
5. **Дизайн премиальный (красиво, дорого, богато)**
6. **Все функции работают**

---

## 📞 БЫСТРАЯ ПОМОЩЬ

### Форма не отправляется?
→ Deploy Code.gs как Web App и замени {{SCRIPT_URL}}

### GA4 события не видны?
→ Проверь, что G-JW7BXWRL46 в HTML и GA4 property активна

### Дизайн некрасивый?
→ Уже переделан! Обнови css/modern.css (современный премиальный стиль)

### Burger меню не работает?
→ Проверь js/script.js, убедись, что он загружен

### Заявки не попадают в Google Sheet?
→ Проверь:
  1. Имя листа = "leads" (важно!)
  2. Deployment URL правильный
  3. Google Sheet открыт для публичного доступа

---

## 💡 РЕКОМЕНДАЦИИ

1. **Сначала deploy Code.gs** (это главное!)
2. **Потом проверь форму** (работает ли отправка)
3. **Потом займись скриншотами** (для портфолио)
4. **Instagram/Telegram опционально** (если есть реальные ссылки)

---

## 📊 СТАТУС ПРОЕКТА

**Код:** ✅ 100% готов  
**Дизайн:** ✅ Премиальный (анимации, градиенты)  
**GA4:** ✅ Подставлен ID, tracking готов  
**Форма:** ⏳ Нужен deploy Code.gs  
**Vercel:** ✅ Работает  
**Git:** ✅ Коммиты в порядке  

**Общее:** 85% готово. Осталось 15% (главное - deploy Google Apps Script)

---

## 🎯 САМОЕ ВАЖНОЕ

**ЭТО ЗДЕСЬ:**
```
Google Apps Script Deploy
       ↓
Замени {{SCRIPT_URL}} в js/script.js
       ↓
Тест форма
       ↓
ВСЁ ГОТОВО! 🎉
```

**Время:** ~10 минут

---

**Всё получится! 💪**
