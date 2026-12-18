# Developer Guide — Байт-Бюро

## Быстрый старт

### 1. Развёртывание локально

```bash
# Переходим в проект
cd /home/Whoami/Desktop/byte-bureau-case

# Запускаем локальный сервер (Python 3)
python -m http.server 8000

# Открываем в браузере
# http://localhost:8000/index.html
```

### 2. Первые замены (обязательно!)

```bash
# 1. Замени {{GA4_ID}} на реальный ID GA4
# Файлы: все 8 HTML файлов

# 2. Замени {{SCRIPT_URL}} на URL Google Apps Script
# Файл: js/script.js

# Используй sed для быстрой замены:
sed -i 's/{{GA4_ID}}/G-YOUR_GA4_ID/g' *.html
sed -i 's|{{SCRIPT_URL}}|https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi|g' js/script.js
```

Подробнее: см. `docs/placeholder-replacements.md`

---

## Структура проекта

```
byte-bureau-case/
├── index.html                 # Главная страница
├── courses.html              # Список всех курсов
├── python.html              # Курс Python
├── intensive.html           # Интенсив "Игра за 7 дней"
├── projects.html            # Проекты учеников
├── about.html              # О школе
├── contacts.html           # Форма заявки
├── challenge.html          # Задача дня (5 задач + промокод)
├── css/
│   ├── style.css           # Основные стили (CSS переменные, reset)
│   └── modern.css          # Современный дизайн (кнопки, компоненты)
├── js/
│   └── script.js           # Весь JavaScript (меню, GA4, формы, фильтр)
├── apps-script/
│   └── Code.gs             # Google Apps Script для обработки заявок
├── docs/
│   ├── prompts.md                    # Промпты для генерации сайта
│   ├── events.md                     # GA4 события
│   ├── report.md                     # Таблица проверок по ТЗ-07
│   ├── setup-checklist.md            # Что делать перед сдачей
│   ├── placeholder-replacements.md   # Как заменить плейсхолдеры
│   ├── screenshots-for-delivery.md   # Какие скриншоты нужны
│   ├── mobile-responsive-checklist.md # Проверка адаптивности
│   └── developer-guide.md            # Этот файл
├── screens/                # Скриншоты для портфолио
├── assets/                 # Изображения и ресурсы (пусто)
└── README.md              # Описание проекта
```

---

## Цвета из ТЗ-07

```css
:root {
    --color-primary: #E0473B;      /* Красный (CTA кнопки) */
    --color-secondary: #1B2240;    /* Тёмный синий (header, footer, h1-h6) */
    --color-accent: #FFC845;       /* Жёлтый (highlight в hero) */
    --color-white: #FFFFFF;        /* Белый (текст в header/footer) */
}
```

Все цвета используются через CSS переменные в `css/style.css`.

---

## Шрифты

```css
:root {
    --font-heading: 'JetBrains Mono', monospace;  /* Заголовки */
    --font-body: 'Inter', sans-serif;              /* Текст */
}
```

Загружаются из Google Fonts (строка 5-6 в каждом HTML).

---

## Responsive Design

### Breakpoints

```css
/* Desktop: 1200px+ */
/* Tablet: 768px - 1199px */
/* Mobile: 375px - 767px */
```

### Media queries в коде

```css
/* Burger меню показывается только на <768px */
@media (max-width: 768px) {
    .burger { display: flex; }
    .menu { position: fixed; right: -100%; }
}

/* Экономим пространство на <400px */
@media (max-width: 400px) {
    .container { padding: 0 16px; }
    section { padding: 1.5rem 0; }
}
```

### CSS clamp() для флюидной типографии

```css
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
/* На 375px: ≈2.2rem, на 1920px: ≈3.5rem */
```

---

## JavaScript функции (js/script.js)

### 1. Burger меню

```javascript
document.querySelector('.burger').addEventListener('click', () => {
    document.querySelector('.menu').classList.toggle('active');
});
```

**Работает так:**
- Клик на `.burger` добавляет/убирает класс `.active` у `.menu`
- CSS: `.menu.active { right: 0; }` → меню входит в view

### 2. GA4 Tracking

```javascript
// Отправляет событие в GA4
function trackButtonClick(buttonId, buttonName, section) {
    gtag('event', 'button_click', {
        'button_id': buttonId,
        'button_name': buttonName,
        'section': section,
        'page_location': window.location.href
    });
}
```

**Используется на всех CTA кнопках:**
```html
<button ... onclick="trackButtonClick('hero_trial', 'Записаться на пробное', 'hero')">
```

### 3. Filter курсов (courses.html)

```javascript
// Фильтрует курсы по возрасту
function filterCourses(age) {
    document.querySelectorAll('.course-card-full').forEach(card => {
        const minAge = parseInt(card.dataset.minAge);
        const maxAge = parseInt(card.dataset.maxAge);
        // Показать/скрыть в зависимости от фильтра
    });
}
```

**HTML:**
```html
<div class="course-card-full" data-min-age="12" data-max-age="17">
```

### 4. Отправка формы в Google Sheets

```javascript
async function submitForm(formData) {
    const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(formData)
    });
}
```

**Требует:**
1. Google Apps Script deployed (Code.gs)
2. SCRIPT_URL установлен
3. Google Sheet должен быть доступен

### 5. Challenge (5 задач)

```javascript
// Проверяет ответ и считает прогресс
function checkAnswer(taskId, userAnswer) {
    const correctAnswer = CHALLENGES[taskId].answer;
    if (userAnswer === correctAnswer) {
        // Правильно!
        // Если все 5 правильно → генерируй промокод
    }
}
```

---

## Google Apps Script (apps-script/Code.gs)

### Как работает

1. Пользователь заполняет форму на contacts.html
2. JavaScript отправляет POST запрос в Google Apps Script
3. Script получает данные и добавляет строку в Google Sheet
4. Возвращает ответ (успех/ошибка)

### Деплой

```bash
# 1. Открыть Google Apps Script Editor
# https://script.google.com

# 2. Создать новый скрипт (New project → Blank project)

# 3. Скопировать содержимое apps-script/Code.gs

# 4. Нажать Deploy → New deployment
#    - Type: Web app
#    - Execute as: (ваш аккаунт)
#    - Who has access: Anyone

# 5. Скопировать Deployment ID из URL
# https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi

# 6. Вставить в js/script.js:
# const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi';
```

### Создание Google Sheet

```
1. Перейти на https://sheets.google.com
2. Создать новую таблицу (Новая таблица)
3. Добавить заголовки в первую строку:
   - Timestamp
   - Name
   - Phone
   - Age
   - Course
   - UTM_Source
   - UTM_Medium
   - UTM_Campaign
4. Скопировать ID таблицы из URL
5. Вставить ID в Code.gs:
   const SPREADSHEET_ID = 'YOUR_SHEET_ID';
```

---

## GA4 Setup

### 1. Создать GA4 property

```
1. https://analytics.google.com
2. Администратор → Создать свойство
3. Тип: Web
4. Имя: "Байт-Бюро"
5. Сохранить
6. Скопировать Measurement ID (G-XXXXXXXXXX)
```

### 2. Установить в проект

Заменить `{{GA4_ID}}` на реальный ID во всех 8 HTML файлах.

### 3. Проверить в real-time

```
1. analytics.google.com → Realtime
2. Открыть сайт (localhost или live)
3. Нажать на CTA кнопку
4. В Realtime должно появиться событие
```

### 4. События, которые отправляются

- `page_view` — загрузка страницы (автоматически)
- `button_click` — клик на CTA
- `form_submit` — отправка формы
- `challenge_complete` — прохождение задач
- `filter_applied` — применение фильтра

Подробнее: см. `docs/events.md`

---

## Тестирование

### Desktop тестирование

```bash
# 1. Запустить локальный сервер
python -m http.server 8000

# 2. Открыть http://localhost:8000
# 3. Проверить:
#    - Все страницы загружаются
#    - Ссылки работают
#    - Кнопки кликабельны
#    - Нет 404 ошибок в консоли (F12)
```

### Мобильное тестирование (375px)

```bash
# 1. F12 → Toggle Device Toolbar (Ctrl+Shift+M)
# 2. Выбрать iPhone SE (375x667)
# 3. Zoom 100%
# 4. Проверить все страницы на 375px
# 5. Убедиться, что нет горизонтального скролла
```

### Функциональные тесты

```javascript
// F12 → Console → вставить и запустить

// Проверка burger меню
document.querySelector('.burger').click();
console.assert(
    document.querySelector('.menu').classList.contains('active'),
    'Burger menu should be active'
);

// Проверка фильтра курсов
document.querySelector('[data-age="12-14"]').click();
const hidden = document.querySelectorAll('.course-card-full[style*="display: none"]').length;
console.assert(hidden > 0, 'Some courses should be hidden after filter');

// Проверка GA4
console.log('GA4 loaded:', typeof gtag !== 'undefined');
```

---

## Дебаггинг

### Проблема: Меню не открывается

```bash
# F12 → Console → проверить:
document.querySelector('.burger') // Should not be null
document.querySelector('.menu')   // Should not be null
document.querySelector('.menu').classList // Should have 'active' class

# Если null → ошибка в HTML селекторе
```

### Проблема: GA4 не отправляет события

```bash
# 1. F12 → Network → Filter: gtag, ga
# 2. Нажать на CTA кнопку
# 3. Должны появиться запросы к Google Analytics

# Если нет → 
# - Проверить, что GA4 ID установлен (не {{GA4_ID}})
# - Проверить, что trackButtonClick() вызывается
# - Проверить консоль на ошибки
```

### Проблема: Форма не отправляется

```bash
# F12 → Console → проверить:
const response = await fetch(SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({name: 'Test'})
});
console.log(await response.text());

# Если ошибка → 
# - SCRIPT_URL содержит {{SCRIPT_URL}} (не заменён)
# - Google Apps Script не deployed
# - CORS проблема (нужно настроить в Google Sheet)
```

---

## Git коммиты

Проект разбит на отдельные коммиты по функциональности:

```bash
# 1. Начальная структура (index.html)
git log --oneline | grep -i "index\|initial"

# 2. Страницы курсов
git log --oneline | grep -i "courses\|python"

# 3. Интенсив и проекты
git log --oneline | grep -i "intensive\|projects"

# 4. Дополнительные страницы
git log --oneline | grep -i "about\|contacts"

# 5. Challenge
git log --oneline | grep -i "challenge"

# 6. Стили
git log --oneline | grep -i "css\|style"

# 7. JavaScript
git log --oneline | grep -i "js\|script"

# 8. Google Apps Script
git log --oneline | grep -i "apps\|script"

# 9. Документация
git log --oneline | grep -i "docs\|readme"
```

Каждый коммит содержит отдельную функцию/компонент (без эмодзи и ИИ-подписей).

---

## Перед сдачей (финальный чеклист)

```
[ ] Все {{GA4_ID}} заменены на реальные ID
[ ] {{SCRIPT_URL}} заменён на реальный URL
[ ] Контакты (+7, email) обновлены (или оставлены как в ТЗ)
[ ] Все страницы загружаются без ошибок
[ ] GA4 события отправляются (проверить в real-time)
[ ] Форма отправляет данные в Google Sheet
[ ] Filter курсов работает
[ ] Challenge задачи работают (промокод генерируется)
[ ] Мобильная версия (375px) работает
[ ] Burger меню открывается/закрывается
[ ] Все ссылки рабочие
[ ] Нет 404 ошибок в консоли
[ ] Скриншоты сделаны (desktop + mobile + функциональность)
```

---

## Вспомогательные команды

```bash
# Проверить, что все плейсхолдеры заменены
grep -r "{{GA4_ID}}" . --include="*.html" --include="*.js"
grep -r "{{SCRIPT_URL}}" . --include="*.js"

# Если вывода нет → все заменено!

# Запустить локальный сервер
python -m http.server 8000
# или
python3 -m http.server 8000

# Если Python не установлен, использовать Node.js:
npx http-server

# Или LiveReload (с автоперезагрузкой):
npx live-server
```

---

## Ресурсы

- **Google Fonts:** https://fonts.google.com/
- **CSS Reference:** https://developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript Reference:** https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **Google Apps Script:** https://developers.google.com/apps-script
- **Google Analytics 4:** https://analytics.google.com/
- **Chrome DevTools:** https://developer.chrome.com/docs/devtools/

---

## Контакты в проекте

Если нужны реальные контакты, замени везде:
- `+7 (495) 123-45-67` → реальный номер
- `info@byte-bureau.ru` → реальный email

Контакты находятся в:
- Footer (на всех 8 страницах)
- contacts.html (в контактной информации)
- intensive.html (в sidebar)
- python.html (в sidebar)

---

## Следующие шаги

1. **Развернуть сайт:**
   - На GitHub Pages: `git push origin main`
   - На свой хостинг: скопировать файлы

2. **Настроить аналитику:**
   - Создать GA4 property
   - Создать Google Sheet для заявок
   - Создать Google Apps Script

3. **Оптимизировать SEO:**
   - Добавить robots.txt
   - Добавить sitemap.xml
   - Добавить meta-описания (уже добавлены)

4. **Мониторить:**
   - Следить за событиями в GA4
   - Проверять заявки в Google Sheet
   - Исправлять ошибки

---

**Version:** 1.0
**Last updated:** December 2026
**Project:** Байт-Бюро (Школа программирования)
