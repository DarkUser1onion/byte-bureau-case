# ⚡ QUICK REFERENCE: Byte Bureau Case

**Быстрая справка по всем шагам и файлам проекта**

---

## 🎯 ГЛАВНОЕ: Deploy Google Apps Script

**❌ ПРОБЛЕМА:** Форма не работает ("Ошибка соединения")

**✅ РЕШЕНИЕ:** Развернуть Web App

**📋 ИНСТРУКЦИИ:**
👉 Откройте: `DEPLOY_INSTRUCTIONS.md`

**⏱️ Время:** 10 минут

---

## 📂 Структура проекта

```
byte-bureau-case/
├── index.html              ✅ Главная страница
├── courses.html            ✅ Каталог курсов (с фильтром)
├── python.html             ✅ Страница Python курса
├── intensive.html          ✅ Интенсивный курс
├── projects.html           ✅ Проекты
├── about.html              ✅ О школе
├── contacts.html           ✅ Контакты (форма) [ТРЕБУЕТ DEPLOY]
├── challenge.html          ✅ Вызов (challenge page)
├── css/
│   ├── variables.css       ✅ CSS переменные
│   ├── style.css           ✅ Основные стили [ОБНОВЛЕНО: pre/code]
│   └── modern.css          ✅ Премиальный дизайн [ОБНОВЛЕНО: 375px + shadows]
├── js/
│   ├── script.js           ✅ Основная логика [ОБНОВЛЕНО: JSON format]
│   ├── burger.js           ✅ Burger меню
│   └── courses-filter.js   ✅ Фильтр курсов
├── apps-script/
│   └── Code.gs             ✅ Google Apps Script [ТРЕБУЕТ DEPLOY]
├── assets/                 ✅ Изображения, логотипы
├── docs/                   ✅ Дополнительная документация
└── README.md               ✅ Описание проекта
```

---

## 📋 Что было исправлено

| Файл | Что изменено | Почему |
|------|-------------|--------|
| **js/script.js** | JSON format вместо URLEncoded | Code.gs парсит JSON |
| **css/modern.css** | Добавлены @media 375px | Кнопки не выходят за границы |
| **css/style.css** | Добавлены pre/code rules | Code blocks не перекрывают текст |
| **css/modern.css** | Усилены shadows на cards | Дизайн выглядит дороже |
| **apps-script/Code.gs** | Переписана обработка JSON | Корректная интеграция с Google Sheet |

---

## 🔗 Важные ссылки

| Название | Ссылка | Статус |
|----------|--------|--------|
| **Vercel Live** | https://byte-bureau-case.vercel.app/ | ✅ Работает |
| **Google Apps Script** | https://script.google.com | ⏳ Требует Deploy |
| **Google Sheet** | 1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680 | ✅ Готов |
| **GA4 Property** | G-JW7BXWRL46 | ✅ Подставлен везде |

---

## 📱 Mobile тестирование (375px)

**Что проверить:**
- [ ] Кнопки не выходят за границы
- [ ] Текст не перекрывается
- [ ] Code blocks имеют горизонтальный скролл
- [ ] Burger меню работает
- [ ] Форма на contacts.html читаема

**Как тестировать:**
```
F12 → DevTools Toggle (Ctrl+Shift+M) → Select iPhone → 375px
```

---

## 🧪 Тестирование формы

### Перед Deploy
👉 Используйте: `PRE_DEPLOY_CHECKLIST.md`

### После Deploy
1. Заполните форму на https://byte-bureau-case.vercel.app/contacts.html
2. Проверьте Google Sheet на вкладке "leads"
3. Проверьте GA4 Realtime → event "form_submit"

---

## 📸 Скриншоты для сдачи

**Desktop (1920x1080):**
- index.html
- courses.html (с фильтром)
- python.html
- contacts.html (заполненная)
- challenge.html

**Mobile (375x667):**
- index.html
- courses.html
- contacts.html
- challenge.html
- (любая из оставшихся)

**Аналитика:**
- GA4 Realtime с event
- Google Sheet с заявкой
- Browser console без ошибок

---

## 🎓 Контакты (как в ТЗ)

- **Телефон:** +7 (495) 123-45-67
- **Email:** info@byte-bureau.ru
- **GA4 ID:** G-JW7BXWRL46

---

## 📊 Статус по компонентам

| Компонент | Статус | Примечание |
|-----------|--------|-----------|
| **8 HTML страниц** | ✅ | Все созданы и работают |
| **GA4 интеграция** | ✅ | Во всех 8 файлах |
| **Burger меню** | ✅ | Функционирует |
| **Filter курсов** | ✅ | Работает |
| **Challenge page** | ✅ | Активна |
| **Дизайн** | ✅ | Премиальный уровень |
| **CSS 375px** | ✅ | Оптимизирован |
| **Форма (локально)** | ✅ | Валидация работает |
| **Форма (Deploy)** | ⏳ | Требует Deploy Gas |
| **Google Sheet** | ✅ | Готов к записи |

---

## 🚀 Финальная проверка (до сдачи)

```
ОБЯЗАТЕЛЬНО:

1. ✅ Развернуть Google Apps Script
   👉 Файл: DEPLOY_INSTRUCTIONS.md

2. ✅ Протестировать форму
   👉 Файл: PRE_DEPLOY_CHECKLIST.md

3. ✅ Собрать скриншоты
   - Desktop: 5 страниц
   - Mobile: 5 скриншотов
   - GA4 event
   - Google Sheet

4. ✅ Финальная проверка по ТЗ
   - Контакты на месте
   - 8 страниц
   - Адаптация 375px
   - Дизайн премиальный
   - Форма работает
   - GA4 интегрирован

ОЖИДАЕМОЕ ВРЕМЯ: 25-30 минут
```

---

## 📚 Все документы проекта

- `DEPLOY_INSTRUCTIONS.md` — Пошаговый Deploy Gas
- `PRE_DEPLOY_CHECKLIST.md` — Чеклист перед Deploy
- `FIXES_APPLIED.md` — Что было исправлено
- `STATUS_REPORT.md` — Полный статус проекта
- `QUICK_REFERENCE.md` — Этот файл
- `PROJECT_SUMMARY.md` — Общее описание
- `FINAL_CHECKLIST.md` — Финальная проверка по ТЗ

---

## 🎯 Следующий шаг

**🔴 КРИТИЧНОЕ:**
1. Откройте `DEPLOY_INSTRUCTIONS.md`
2. Следуйте шагам Deploy
3. Протестируйте форму
4. Вернитесь для финального тестирования

**⏱️ Оставшееся время:** ~30 минут

---

*Создано: 18 декабря 2026*
*Статус: Готово к Deploy + финальному тестированию*
