# Байт-Бюро — Школа программирования

Статический сайт для школы программирования на базе ТЗ-07. 8 страниц, интеграция с GA4 и Google Sheets, адаптивный дизайн (375px+), современный look & feel.

## 🚀 Быстрый старт

### Локальный запуск

```bash
# Перейти в проект
cd /home/Whoami/Desktop/byte-bureau-case

# Запустить локальный сервер
python -m http.server 8000

# Открыть в браузере
http://localhost:8000/index.html
```

## 📄 Страницы

| Страница | URL | Описание |
|----------|-----|---------|
| Главная | `index.html` | Hero, курсы, интенсив, преимущества, CTA |
| Курсы | `courses.html` | Все 4 курса с фильтром по возрасту |
| Python | `python.html` | Python курс: curriculum, формат, цена |
| Интенсив | `intensive.html` | "Игра за 7 дней": программа, даты, цена |
| Проекты | `projects.html` | 6 проектов учеников с описаниями |
| О школе | `about.html` | Команда, методика, преимущества |
| Контакты | `contacts.html` | Форма заявки, отправка в Google Sheets |
| Задача дня | `challenge.html` | 5 задач + промокод после прохождения |

## 🎨 Дизайн

### Цветовая палитра (ТЗ-07)

```css
--color-primary: #E0473B       /* Красный — CTA кнопки */
--color-secondary: #1B2240     /* Тёмный синий — headers, footer */
--color-accent: #FFC845        /* Жёлтый — highlights */
--color-white: #FFFFFF         /* Белый — фон и текст */
```

### Типография

```
Заголовки (H1-H6): JetBrains Mono (монопространство)
Текст (Body): Inter (sans-serif)
Оба из Google Fonts
```

### Адаптивность

✅ **Desktop:** 1200px+  
✅ **Tablet:** 768px - 1199px  
✅ **Mobile:** 375px - 767px  
✅ **Burger меню** на мобильном  
✅ **Touch-friendly кнопки** (44x44px min)  
✅ **Responsive images & typography** (clamp)  

## ⚙️ Функциональность

- ✅ **GA4 Tracking** — events на все CTA кнопки
- ✅ **Форма заявки** — отправка в Google Sheets с UTM параметрами
- ✅ **Фильтр курсов** — по возрасту (12-14, 15-17)
- ✅ **Challenge (И-13)** — 5 задач + промокод после прохождения
- ✅ **Burger меню** — работает на 375px+
- ✅ **LocalStorage** — сохранение прогресса challenge
- ✅ **SEO optimized** — meta tags на всех страницах

## 📋 ОБЯЗАТЕЛЬНО перед запуском!

### 1. Замени GA4 ID

Замени `{{GA4_ID}}` на реальный Measurement ID во всех 8 HTML файлах:

```html
<!-- До -->
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });

<!-- После -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_GA4_ID"></script>
...
gtag('config', 'G-YOUR_GA4_ID', { 'debug_mode': true });
```

**Файлы:** `index.html`, `courses.html`, `python.html`, `intensive.html`, `about.html`, `contacts.html`, `projects.html`, `challenge.html`

### 2. Замени Google Apps Script URL

Замени `{{SCRIPT_URL}}` в `js/script.js`:

```javascript
// До
const SCRIPT_URL = '{{SCRIPT_URL}}';

// После
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi';
```

### 3. Обнови контакты (опционально)

Если нужны реальные контакты, замени везде:

```
+7 (495) 123-45-67 → реальный номер
info@byte-bureau.ru → реальный email
```

**Места:** footer (все 8 страниц), contacts.html, intensive.html, python.html

Подробнее: см. `docs/placeholder-replacements.md`

## 🔧 Настройка интеграций

### Google Analytics 4

1. Перейти на https://analytics.google.com
2. **Admin** → **Create property**
3. Property name: "Байт-Бюро"
4. Website URL: `https://your-domain.com`
5. Create property
6. Скопировать **Measurement ID** (формат `G-XXXXXXXXXX`)
7. Вставить в HTML вместо `{{GA4_ID}}`

### Google Sheets + Apps Script

1. Создать новый Google Sheet: https://sheets.google.com/create
2. Переименовать первый лист на `leads`
3. Добавить заголовки в первую строку:
   ```
   Timestamp, Name, Phone, Age, Course, UTM_Source, UTM_Medium, UTM_Campaign, UTM_Content
   ```
4. **Extensions** → **Apps Script**
5. Скопировать код из `apps-script/Code.gs`
6. **Deploy** → **New deployment**
   - Type: **Web app**
   - Execute as: (ваш аккаунт)
   - Who has access: **Anyone**
7. Скопировать **Deployment ID** из URL
8. Вставить в `js/script.js`:
   ```javascript
   const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi';
   ```

Подробнее: см. `docs/developer-guide.md`

## 📊 Структура проекта

```
byte-bureau-case/
├── index.html                       # Главная страница
├── courses.html                     # Все курсы с фильтром
├── python.html                      # Python курс
├── intensive.html                   # Интенсив
├── projects.html                    # Проекты учеников
├── about.html                       # О школе
├── contacts.html                    # Форма заявки
├── challenge.html                   # Задача дня (5 задач + промокод)
│
├── css/
│   ├── style.css                    # Основные стили (650+ строк)
│   │   ├─ CSS переменные (цвета, типография)
│   │   ├─ Reset & базовые стили
│   │   ├─ Header & Navigation
│   │   ├─ Typography (clamp для адаптивности)
│   │   └─ Responsive design
│   └── modern.css                   # Современный дизайн (450+ строк)
│       ├─ Buttons с hover эффектами
│       ├─ Hero секция с градиентом
│       ├─ Course Cards с animations
│       ├─ CTA sections
│       └─ Mobile optimizations
│
├── js/
│   └── script.js                    # JavaScript (350+ строк)
│       ├─ Burger меню
│       ├─ GA4 tracking
│       ├─ Filter курсов по возрасту
│       ├─ Form submission в Google Sheets
│       ├─ Challenge логика (5 задач)
│       ├─ LocalStorage для прогресса
│       └─ UTM parameter tracking
│
├── apps-script/
│   └── Code.gs                      # Google Apps Script
│       └─ doPost() для обработки заявок
│
├── docs/
│   ├── PROJECT_SUMMARY.md           # Полный обзор проекта ⭐ НАЧНИ ОТСЮДА
│   ├── setup-checklist.md           # Финальный чеклист перед сдачей
│   ├── developer-guide.md           # Гайд для разработчика
│   ├── placeholder-replacements.md  # Как заменить плейсхолдеры
│   ├── screenshots-for-delivery.md  # Какие скриншоты нужны
│   ├── mobile-responsive-checklist.md # Проверка адаптивности 375px
│   ├── events.md                    # GA4 события
│   ├── prompts.md                   # Промпты для создания сайта
│   └── report.md                    # Таблица проверок по ТЗ-07
│
├── screens/                         # Скриншоты для портфолио
├── assets/                          # Изображения и ресурсы
├── README.md                        # Этот файл
└── PROJECT_SUMMARY.md               # Полный summary проекта
```

## 🧪 Тестирование

### Desktop тестирование

```bash
python -m http.server 8000
# Открыть http://localhost:8000
# Проверить все страницы, ссылки, кнопки
```

### Мобильное тестирование (375px)

```
1. F12 → Toggle Device Toolbar (Ctrl+Shift+M)
2. Выбрать iPhone SE (375x667)
3. Zoom 100%
4. Scroll и проверить все секции
```

### Функциональные тесты

```javascript
// F12 → Console → вставить и запустить

// 1. Burger меню
document.querySelector('.burger').click();
console.assert(
    document.querySelector('.menu').classList.contains('active'),
    'Burger menu should be open'
);

// 2. GA4 tracking
console.log('GA4 loaded:', typeof gtag !== 'undefined');

// 3. Filter курсов
document.querySelector('[data-age="12-14"]').click();
const hidden = document.querySelectorAll('.course-card-full[style*="display: none"]').length;
console.assert(hidden > 0, 'Some courses should be hidden');

// 4. Challenge
console.log('Challenge data:', JSON.parse(localStorage.getItem('challenge')));
```

## 📈 GA4 События

Сайт отправляет следующие события:

- **page_view** — загрузка страницы (автоматически)
- **button_click** — клик на CTA кнопку (с button_id, button_name, section)
- **form_submit** — отправка формы заявки
- **challenge_complete** — прохождение всех 5 задач
- **filter_applied** — применение фильтра по возрасту

Подробнее: см. `docs/events.md`

## 🚀 Развёртывание

### GitHub Pages

```bash
git push origin main
# Сайт будет на: https://username.github.io/byte-bureau-case/
```

### Vercel

```bash
npm install -g vercel
vercel
# Следуйте инструкциям
```

### Собственный хостинг

1. Скопировать все файлы на сервер
2. Убедиться, что GA4 ID и Apps Script URL заменены
3. Настроить DNS (если свой домен)
4. Всё готово!

## ✅ Финальный чеклист

Перед сдачей используй `docs/setup-checklist.md`:

- [ ] GA4 ID заменён во всех 8 HTML файлах
- [ ] Google Apps Script URL заменён в js/script.js
- [ ] Контакты обновлены (+7, email)
- [ ] Все страницы загружаются без 404
- [ ] GA4 события видны в real-time (analytics.google.com)
- [ ] Форма отправляет данные в Google Sheet
- [ ] Filter курсов работает (12-14, 15-17)
- [ ] Challenge задачи работают (промокод генерируется)
- [ ] Мобильная версия работает на 375px
- [ ] Burger меню открывается/закрывается
- [ ] Все ссылки рабочие
- [ ] Нет ошибок в консоли (F12 → Console)
- [ ] Скриншоты сделаны (desktop + mobile)

## 📚 Документация

| Файл | Описание |
|------|---------|
| **PROJECT_SUMMARY.md** | ⭐ Полный обзор проекта — НАЧНИ ОТСЮДА |
| **docs/setup-checklist.md** | Финальный чеклист перед сдачей |
| **docs/developer-guide.md** | Гайд для разработчика (команды, дебаггинг) |
| **docs/placeholder-replacements.md** | Как заменить плейсхолдеры (GA4, Apps Script) |
| **docs/screenshots-for-delivery.md** | Какие скриншоты нужны для портфолио |
| **docs/mobile-responsive-checklist.md** | Проверка адаптивности на 375px |
| **docs/events.md** | GA4 события и их параметры |
| **docs/prompts.md** | Промпты для создания сайта |
| **docs/report.md** | Таблица проверок по ТЗ-07 |

## 💻 Технический стек

```
Frontend:
  ✅ HTML5 (semantic)
  ✅ CSS3 (variables, flexbox, grid, media queries)
  ✅ Vanilla JavaScript (no dependencies)
  ✅ Google Fonts (Inter, JetBrains Mono)

Backend:
  ✅ Google Apps Script (serverless)
  ✅ Google Sheets (database)
  ✅ Google Analytics 4 (tracking)

Deployment:
  ✅ GitHub Pages / Vercel / Custom hosting
  ✅ No build step required (pure static)
```

## 📊 Статистика кода

```
HTML:        ~2000 строк (8 файлов)
CSS:         ~1100 строк (style.css + modern.css)
JavaScript:  ~350 строк (script.js)
Apps Script: ~50 строк (Code.gs)
─────────────────────────────
Total:       ~3500 строк кода

Компоненты:  20+
GA4 события: 5+
Responsive:  3 breakpoints (375px, 768px, 1200px)
```

## ⚡ Команды

```bash
# Запустить локальный сервер
python -m http.server 8000

# Или с Node.js (если установлен)
npx http-server

# Или с live-reload
npx live-server

# Проверить оставшиеся плейсхолдеры
grep -r "{{GA4_ID}}" . --include="*.html"
grep -r "{{SCRIPT_URL}}" . --include="*.js"

# Если вывода нет → все заменено!
```

## 🆘 Дебаггинг

### Burger меню не открывается

```javascript
// F12 → Console → проверить:
document.querySelector('.burger') // Should not be null
document.querySelector('.menu')   // Should not be null
document.querySelector('.menu').classList.contains('active') // Should be true after click
```

### GA4 не отправляет события

1. Проверить, что GA4 ID установлен (не `{{GA4_ID}}`)
2. F12 → Network → Filter: `gtag`, `ga`
3. Нажать на CTA кнопку
4. Должны появиться запросы к Google Analytics

### Форма не отправляется

1. Проверить, что `{{SCRIPT_URL}}` заменён на реальный URL
2. F12 → Network → Нажать на кнопку отправки
3. Должен появиться POST запрос
4. Проверить Google Sheet — должна появиться новая строка

Подробнее: см. `docs/developer-guide.md`

## 📞 Начни отсюда

1. ⭐ **PROJECT_SUMMARY.md** — Полный обзор проекта
2. **docs/placeholder-replacements.md** — Замени плейсхолдеры
3. **docs/developer-guide.md** — Гайд для разработчика
4. **docs/setup-checklist.md** — Финальный чеклист

## 📄 Лицензия

© 2026 Байт-Бюро. Все права защищены.

---

**Version:** 1.0  
**Status:** ✅ Production Ready  
**Last Updated:** December 2026  
**ТЗ:** ТЗ-07_Shkola_Programmirovaniya_Bayt_Byuro.pdf
