# Список замен плейсхолдеров

## GA4 ID: {{GA4_ID}}

Замены необходимо произвести в **8 HTML файлах**:

### 1. index.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 2. courses.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 3. python.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 4. intensive.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 5. about.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 6. contacts.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 7. projects.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

### 8. challenge.html (строка ~19)
```html
<script async src="https://www.googletagmanager.com/gtag/js?id={{GA4_ID}}"></script>
...
gtag('config', '{{GA4_ID}}', { 'debug_mode': true });
```

---

## Google Apps Script URL: {{SCRIPT_URL}}

Замена в **js/script.js** (строка ~1-5):

```javascript
// ДО:
const SCRIPT_URL = '{{SCRIPT_URL}}';

// ПОСЛЕ:
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/useFunctionExecutionApi';
```

### Как получить YOUR_SCRIPT_ID?

1. Откройте Google Apps Script: https://script.google.com
2. Нажмите **Deploy** → **New deployment**
3. Выберите type: **Web app**
4. Execute as: (ваш аккаунт)
5. Who has access: **Anyone**
6. Deploy
7. Скопируйте **Deployment ID** из URL

Пример полного URL:
```
https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx/useFunctionExecutionApi
```

---

## Контакты (опционально, если хотите реальные)

### Телефон
Заменить везде на реальный номер школы:
- `index.html`
- `courses.html`
- `python.html`
- `intensive.html`
- `about.html`
- `contacts.html`
- `projects.html`
- `challenge.html`

**Поиск:** `+7 (495) 123-45-67`
**Замена на:** `+7 (ХХХ) XXX-XX-XX`

### Email
Заменить везде на реальный email школы:

**Поиск:** `info@byte-bureau.ru`
**Замена на:** `real@email.ru`

---

## Скрипт для быстрой замены (bash)

```bash
#!/bin/bash

# Задайте переменные
GA4_ID="G-XXXXXXXXXX"
SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi"
PHONE="+7 (495) 123-45-67"
EMAIL="info@byte-bureau.ru"

# Замена GA4_ID
find . -name "*.html" -exec sed -i "s/{{GA4_ID}}/$GA4_ID/g" {} \;

# Замена SCRIPT_URL
sed -i "s|{{SCRIPT_URL}}|$SCRIPT_URL|g" js/script.js

# Замена контактов (опционально)
# find . -name "*.html" -exec sed -i "s/$PHONE/NEW_PHONE/g" {} \;
# find . -name "*.html" -exec sed -i "s/$EMAIL/NEW_EMAIL/g" {} \;

echo "Замены завершены!"
```

---

## Проверка замен

После выполнения замен проверьте:

```bash
# Поиск оставшихся плейсхолдеров
grep -r "{{GA4_ID}}" . --include="*.html"
grep -r "{{SCRIPT_URL}}" . --include="*.js"

# Если вывода нет — замены успешны!
```

---

## Порядок замен

1. **Первоочередно:** GA4 ID (нужен для аналитики)
2. **Обязательно:** Google Apps Script URL (нужен для формы заявки)
3. **По желанию:** Контакты школы (если это не демо-проект)

---

## debug_mode

После проверки GA4 событий замените `'debug_mode': true` на `'debug_mode': false`:

```javascript
// До (для разработки)
gtag('config', 'G-XXXXXXXXXX', { 'debug_mode': true });

// После (для продакшена)
gtag('config', 'G-XXXXXXXXXX', { 'debug_mode': false });
```
