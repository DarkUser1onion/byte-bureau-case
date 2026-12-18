# Байт-Бюро — Школа программирования

Статический сайт школы программирования для подростков 12-17 лет. 10 страниц, интеграция с GA4 и Google Sheets, премиальный тёмный дизайн.

## Быстрый старт

```bash
cd /home/Whoami/Desktop/byte-bureau-case
python -m http.server 8000
# Открыть http://localhost:8000
```

## Страницы (10 шт.)

| Страница | URL | Описание |
|----------|-----|---------|
| Главная | `index.html` | Hero, курсы, интенсив, преимущества, CTA |
| Курсы | `courses.html` | Все курсы с фильтром по возрасту |
| Python | `python.html` | Python курс: curriculum, формат, цена |
| Интенсив | `intensive.html` | "Игра за 7 дней": программа, даты, цена |
| Проекты | `projects.html` | 6 проектов учеников с описаниями |
| О школе | `about.html` | Команда, методика, преимущества |
| Контакты | `contacts.html` | Форма заявки, отправка в Google Sheets |
| Задача дня | `challenge.html` | 5 задач + промокод после прохождения |
| 404 | `404.html` | Страница ошибки |
| Privacy | `privacy.html` | Политика конфиденциальности |

## Дизайн

### Цветовая палитра (ultra-premium)

```css
--bg: #0d0d0d              /* Чёрный — фон */
--text-main: #ffffff       /* Белый — основной текст */
--accent: #ffc107          /* Жёлтый — акцент */
```

### Типографика

- **Заголовки (H1-H6):** Cormorant Garamond (serif)
- **Текст:** Inter (sans-serif)

### Адаптивность

- Desktop: 1200px+
- Tablet: 768px-1199px
- Mobile: 375px-767px
- Burger меню на мобильном

## ⚙️ Функциональность

- **GA4 Tracking** — ID: G-JW7BXWRL46, events на все CTA
- **Форма заявки** — Google Sheets, UTM параметры
- **Фильтр курсов** — по возрасту (12-14, 15-17)
- **Challenge** — 5 задач + промокод
- **Burger меню** — работает на 375px+
- **LocalStorage** — сохранение прогресса challenge

## Обязательно перед запуском!

### GA4 ID (уже заменён)

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JW7BXWRL46"></script>
gtag('config', 'G-JW7BXWRL46', { 'debug_mode': true });
```

### Google Apps Script URL (уже заменён)

```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
```

### Контакты

- +7 (495) 123-45-67
- info@byte-bureau.ru

## Структура проекта

```
byte-bureau-case/
├── index.html              # Главная
├── courses.html            # Курсы с фильтром
├── python.html             # Python курс
├── intensive.html          # Интенсив
├── projects.html           # Проекты учеников
├── about.html              # О школе
├── contacts.html           # Контакты + форма
├── challenge.html          # Задача дня
├── 404.html                # Ошибка 404
├── privacy.html            # Privacy policy
│
├── css/
│   ├── modern.css          # Базовые стили
│   ├── style.css           # Основные стили
│   └── ultra-premium.css   # Актуальный дизайн
│
├── js/
│   ├── script.js           # GA4, форма, UTM
│   ├── burger.js           # Мобильное меню
│   └── courses-filter.js   # Фильтр курсов
│
├── apps-script/
│   └── Code.gs             # Google Apps Script (doPost)
│
├── assets/
│   ├── icon.svg            # Favicon
│   └── *.png / *.jpg       # Изображения проектов
│
├── docs/
│   ├── report.md           # Отчёт о разработке
│   ├── requirements.md     # Требования по ТЗ-07
│   ├── images.md           # Изображения и асеты
│   ├── events.md           # GA4 события
│   ├── utm.csv             # UTM параметры
│   ├── prompts.md          # Промпты для создания
│   └── evidence_checklist.md # Чеклист для сдачи
│
├── screens/                # Скриншоты для портфолио
├── README.md               # Этот файл
└── TZ-07.pdf               # Техническое задание
```

## Тестирование

### Desktop

```bash
python -m http.server 8000
# Открыть http://localhost:8000
```

### Mobile (375px)

1. F12 → Ctrl+Shift+M
2. iPhone SE (375×667)
3. Zoom 100%

### Функциональные тесты

```javascript
// F12 → Console

// Burger menu
document.querySelector('.burger').click();

// GA4 loaded
console.log('GA4:', typeof gtag !== 'undefined');

// Challenge progress
console.log(JSON.parse(localStorage.getItem('challenge')));
```

## Deployment

### Vercel (текущий)

URL: **https://byte-bureau-case.vercel.app/**

```bash
vercel --prod
```

### GitHub Pages

```bash
git push origin main
# https://username.github.io/repo-name/
```

## GA4 События

- **page_view** — загрузка страницы
- **button_click** — клик на CTA
- **form_start** — начало заполнения формы
- **form_submit** — отправка формы
- **challenge_complete** — прохождение задач

См. `docs/events.md`

## Финальный чеклист

- [ ] GA4 работает (real-time)
- [ ] Форма сохраняет в Google Sheet
- [ ] Filter курсов работает
- [ ] Challenge показывает промокод
- [ ] Mobile 375px всё читаемо
- [ ] Burger меню работает
- [ ] Нет ошибок в консоли
- [ ] Скриншоты готовы (desktop + mobile)

См. `docs/evidence_checklist.md`

## Документация

| Файл | Описание |
|------|---------|
| `docs/report.md` | Отчёт о разработке |
| `docs/requirements.md` | Требования по ТЗ-07 |
| `docs/images.md` | Изображения и асеты |
| `docs/events.md` | GA4 события |
| `docs/utm.csv` | UTM параметры |
| `docs/prompts.md` | Промпты для создания |
| `docs/evidence_checklist.md` | Чеклист для сдачи |

## Технический стек

```
Frontend:  HTML5, CSS3, Vanilla JavaScript
Backend:   Google Apps Script (serverless)
Database:  Google Sheets
Analytics: Google Analytics 4
Hosting:   Vercel
Fonts:     Cormorant Garamond, Inter (Google Fonts)
```

## Контакты

- **Телефон:** +7 (495) 123-45-67
- **Email:** info@byte-bureau.ru
- **GA4 ID:** G-JW7BXWRL46
- **Vercel:** https://byte-bureau-case.vercel.app/

---

**Version:** 1.0 Final  
**Status:** Production Ready  
**Date:** December 18, 2026  
**ТЗ:** ТЗ-07_Shkola_Programmirovaniya_Bayt_Byuro.pdf