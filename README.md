# Байт-Бюро — Школа программирования

Статический сайт школы программирования для подростков 12–17 лет с интеграцией Google Analytics 4 и Google Apps Script для обработки заявок.

## 🎯 Целевой сценарий

**Кто придёт:** Родитель подростка 12–17 лет, заинтересованный в обучении программированию.

**Что сделает:**
1. Перейдёт на сайт (возможно, по UTM-ссылке из Instagram/VK)
2. Изучит курсы, возможно, отфильтрует по возрасту
3. Решит "Задачу дня" (challenge.html) и получит промокод
4. Заполнит форму заявки на пробное занятие (contacts.html)

**По какому статусу понятно, что заказчик получил результат:**
- В Google Таблице "leads" появилась заявка со статусом `new`
- После обработки менеджером статус изменён на `contacted` → `trial_scheduled` → `paid`
- Статус **`paid`** = оплачен курс, цель достигнута

## 🌐 Ссылка на сайт

После деплоя на Vercel: `https://your-project-name.vercel.app`

_(замените после публикации)_

## ✅ Что осталось проверить

- [ ] Заменить `{{GA4_ID}}` на реальный ID Google Analytics 4
- [ ] Заменить `{{SCRIPT_URL}}` на URL вашего Google Apps Script
- [ ] Проверить работу формы и получение заявок в Google Таблице
- [ ] Проверить отправку событий в GA4 (используйте DebugView)
- [ ] Протестировать адаптивность на мобильных (особенно 375px)
- [ ] Добавить реальные UTM-ссылки в рекламные кампании

## 📊 И-13: Задача дня (Challenge)

**Входные данные:**
- 5 простых задач по программированию
- Ответы проверяются на клиенте (JavaScript)
- Без учёта регистра и лишних пробелов

**Выходные данные:**
- Если все 5 задач решены правильно → промокод `BYTE-5-OFF` (скидка 500 ₽)
- Отправляется GA4-событие `challenge_complete` с параметром `score: 5`

**Правильные ответы:**
1. `15` (результат 5 + 10)
2. `a` (тег ссылки в HTML)
3. `Hello World` (конкатенация строк)
4. `12` (результат 3 * 4)
5. `for` (цикл в Python)

## 🚀 Развёртывание

### 1. Google Apps Script

1. Создайте [Google Таблицу](https://sheets.google.com)
2. Переименуйте первый лист в `leads`
3. Добавьте заголовки:
   ```
   request_id | created_at | name | email | phone | age | course | utm_source | utm_medium | utm_campaign | utm_content | status
   ```
4. Extensions → Apps Script
5. Вставьте код из `apps-script/Code.gs`
6. Deploy → New deployment → Web app:
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Скопируйте URL и замените `{{SCRIPT_URL}}` во всех HTML-файлах

### 2. Google Analytics 4

1. Создайте аккаунт GA4
2. Скопируйте Measurement ID (формат `G-XXXXXXXXXX`)
3. Замените `{{GA4_ID}}` во всех HTML-файлах (в теге gtag.js)
4. Проверьте работу в DebugView GA4

### 3. Vercel

1. Установите Vercel CLI: `npm install -g vercel`
2. В корне проекта запустите: `vercel`
3. Следуйте инструкциям
4. После деплоя получите URL вида `https://byte-bureau-case.vercel.app`

Или через GitHub:
1. Загрузите код в GitHub репозиторий
2. Подключите репозиторий к [Vercel](https://vercel.com)
3. Vercel автоматически задеплоит проект

## 📂 Структура проекта

```
byte-bureau-case/
├── index.html              # Главная страница
├── courses.html            # Список курсов с фильтром
├── python.html             # Страница курса Python
├── intensive.html          # Интенсив "Игра за 7 дней"
├── projects.html           # Проекты учеников
├── about.html              # О школе
├── contacts.html           # Контакты и форма заявки
├── challenge.html          # Задача дня (И-13)
├── css/
│   └── style.css           # Единый файл стилей
├── js/
│   └── script.js           # Логика GA4-событий, форма, challenge
├── apps-script/
│   └── Code.gs             # Google Apps Script для обработки заявок
├── docs/
│   ├── prompts.md          # Журнал промтов
│   ├── utm.csv             # Примеры UTM-ссылок
│   ├── events.md           # Список GA4-событий
│   └── report.md           # Шаблон отчёта
└── README.md               # Этот файл
```

## 🎨 Дизайн

- **Шрифты:** JetBrains Mono (заголовки/код), Inter (текст)
- **Цвета:**
  - Красный: `#E0473B` (primary)
  - Тёмно-синий: `#1B2240` (secondary)
  - Жёлтый: `#FFC845` (accent)
  - Белый: `#FFFFFF`

## 📧 Контакты

- Телефон: +7 (495) 123-45-67
- Email: info@byte-bureau.ru
- Telegram: @bytebureauschool
- Instagram: @byte.bureau

## 📝 Лицензия

© 2026 Байт-Бюро. Все права защищены.
