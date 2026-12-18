# Финальное развёртывание

Этот файл содержит пошаговые инструкции для запуска сайта в продакшене.

---

## Шаг 1: Замена плейсхолдеров (обязательно!)

### 1.1 GA4 ID

Замени `{{GA4_ID}}` во всех 8 HTML файлах.

**Вариант 1: Вручную**
1. Открой каждый файл в редакторе
2. Используй Find & Replace (Ctrl+H / Cmd+H)
3. Find: `{{GA4_ID}}`
4. Replace: `G-YOUR_GA4_ID`
5. Replace All

**Вариант 2: Скрипт (bash/zsh)**
```bash
GA4_ID="G-YOUR_GA4_ID"
find . -name "*.html" -exec sed -i "s/{{GA4_ID}}/$GA4_ID/g" {} \;
```

**Вариант 3: PowerShell (Windows)**
```powershell
$GA4_ID = "G-YOUR_GA4_ID"
Get-ChildItem -Filter "*.html" -Recurse | 
  ForEach-Object { 
    $content = Get-Content $_.FullName
    $content -replace "{{GA4_ID}}", $GA4_ID | Set-Content $_.FullName
  }
```

### 1.2 Google Apps Script URL

Замени `{{SCRIPT_URL}}` в `js/script.js`.

**Вручную:**
1. Открой `js/script.js`
2. Найди строку (примерно на строке 2):
   ```javascript
   const SCRIPT_URL = '{{SCRIPT_URL}}';
   ```
3. Замени на:
   ```javascript
   const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi';
   ```

**Скрипт:**
```bash
SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi"
sed -i "s|{{SCRIPT_URL}}|$SCRIPT_URL|g" js/script.js
```

### 1.3 Контакты (опционально)

Если нужны реальные контакты:

```bash
# Поиск текущих контактов
grep -r "+7 (495) 123-45-67" . --include="*.html"
grep -r "info@byte-bureau.ru" . --include="*.html"

# Замена телефона
OLD_PHONE="+7 (495) 123-45-67"
NEW_PHONE="+7 (XXX) XXX-XX-XX"
find . -name "*.html" -exec sed -i "s/$OLD_PHONE/$NEW_PHONE/g" {} \;

# Замена email
OLD_EMAIL="info@byte-bureau.ru"
NEW_EMAIL="new@email.ru"
find . -name "*.html" -exec sed -i "s/$OLD_EMAIL/$NEW_EMAIL/g" {} \;
```

### 1.4 Проверка замен

```bash
# Если вывода нет → все заменено!
grep -r "{{GA4_ID}}" . --include="*.html"
grep -r "{{SCRIPT_URL}}" . --include="*.js"
```

---

## Шаг 2: Настройка Google Services

### 2.1 Google Analytics 4

```
1. Перейти на https://analytics.google.com
2. Нажать "Start measuring" / "Create property"
3. Добавить информацию:
   - Property name: "Байт-Бюро"
   - Website URL: https://your-domain.com
   - Industry: Education
   - Business objectives: Lead generation, Engagement
4. Create property
5. В левом меню: Admin → Property → Measurement ID
6. Скопировать Measurement ID (G-XXXXXXXXXX)
7. Вставить в HTML вместо {{GA4_ID}}
```

**Проверка:**
1. Открыть сайт (локально или live)
2. analytics.google.com → Realtime
3. Нажать кнопку CTA
4. В Realtime должно появиться событие

### 2.2 Google Sheets + Apps Script

```
1. Создать новый Google Sheet:
   https://sheets.google.com/create

2. Переименовать первый лист:
   Sheet1 → "leads"

3. Добавить заголовки в A1:I1:
   Timestamp | Name | Phone | Age | Course | UTM_Source | UTM_Medium | UTM_Campaign | UTM_Content

4. Extensions → Apps Script
   (или Apps Script → New project)

5. Удалить весь код по умолчанию

6. Скопировать содержимое apps-script/Code.gs

7. В Code.gs найти строку:
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
   
   Заменить на ID вашего Google Sheet:
   - Открыть Google Sheet
   - Копировать ID из URL: docs.google.com/spreadsheets/d/{ID}/edit
   
8. Нажать Save

9. Deploy → New deployment:
   - Type: Web app
   - Execute as: (ваш аккаунт)
   - Who has access: Anyone
   - Deploy

10. Скопировать URL из "Deployment ID":
    https://script.google.com/macros/s/{DEPLOYMENT_ID}/useFunctionExecutionApi

11. Вставить в js/script.js вместо {{SCRIPT_URL}}
```

**Проверка:**
1. Открыть contacts.html
2. Заполнить форму
3. Нажать "Записаться на пробное"
4. Проверить Google Sheet — должна появиться новая строка

---

## Шаг 3: Локальное тестирование

### 3.1 Запустить сервер

```bash
# Python 3
python -m http.server 8000

# Или Python 2
python -m SimpleHTTPServer 8000

# Или Node.js
npx http-server

# Или с live-reload (автоперезагрузка при изменении файлов)
npx live-server
```

### 3.2 Проверить все страницы

```
Открыть http://localhost:8000
Проверить:
  ✅ index.html загружается
  ✅ Все меню ссылки работают
  ✅ Burger меню открывается (на мобильном)
  ✅ Кнопки CTA работают
  ✅ Нет 404 ошибок в F12 Console
```

### 3.3 Мобильное тестирование (375px)

```
1. F12 → Toggle Device Toolbar (Ctrl+Shift+M)
2. Выбрать iPhone SE или ввести 375x667
3. Zoom 100%
4. Scroll через все страницы
5. Проверить:
   ✅ Нет горизонтального скролла
   ✅ Текст читаемый
   ✅ Кнопки имеют размер ≥44x44px
   ✅ Burger меню работает
   ✅ Form поля видны
```

### 3.4 Функциональные тесты

```javascript
// F12 → Console → вставить и запустить каждый

// 1. Burger меню работает?
document.querySelector('.burger').click();
console.log('Menu active?', document.querySelector('.menu').classList.contains('active'));

// 2. GA4 загружен?
console.log('GA4 loaded?', typeof gtag !== 'undefined');

// 3. Filter курсов работает?
document.querySelector('[data-age="12-14"]').click();
console.log('Courses hidden?', document.querySelectorAll('.course-card-full[style*="display: none"]').length > 0);

// 4. Challenge загружен?
console.log('Challenge:', JSON.parse(localStorage.getItem('challenge')));
```

---

## Шаг 4: Развёртывание на хостинг

### Вариант 1: GitHub Pages (бесплатно)

```bash
# 1. Инициализировать git (если не инициализирован)
git init

# 2. Добавить все файлы
git add .

# 3. Создать первый коммит
git commit -m "Initial commit: Byte Bureau website"

# 4. Добавить remote репозиторий
git remote add origin https://github.com/YOUR_USERNAME/byte-bureau-case.git

# 5. Создать ветку main (если не существует)
git branch -M main

# 6. Push на GitHub
git push -u origin main

# 7. На GitHub: Settings → Pages → Branch: main → Save
# Сайт будет на: https://YOUR_USERNAME.github.io/byte-bureau-case/
```

### Вариант 2: Vercel (рекомендуется)

```bash
# 1. Установить Vercel CLI
npm install -g vercel

# 2. Залогиниться
vercel login

# 3. Deploy
vercel

# Следовать инструкциям на экране
# Сайт будет на: https://byte-bureau-case.vercel.app (или custom domain)
```

### Вариант 3: Собственный хостинг

```bash
# 1. Скопировать всё на сервер
scp -r . user@host:/var/www/byte-bureau-case/

# 2. Убедиться, что GA4 ID и Apps Script URL заменены
# 3. Настроить DNS (если свой домен)
# 4. Всё готово!
```

---

## Шаг 5: Финальные проверки

### Checklist перед сдачей

```
[ ] GA4 ID заменён во всех 8 HTML файлах (проверить grep)
[ ] Google Apps Script URL заменён в js/script.js (проверить grep)
[ ] Контакты обновлены (+7, email)
[ ] Локально сайт загружается без ошибок
[ ] GA4 события видны в real-time (analytics.google.com → Realtime)
[ ] Форма отправляет данные в Google Sheet (контакты видны)
[ ] Filter курсов работает (12-14, 15-17 скрывают курсы)
[ ] Challenge задачи работают (промокод генерируется после 5 задач)
[ ] Мобильная версия работает на 375px (нет горизонтального скролла)
[ ] Burger меню открывается и закрывается
[ ] Все ссылки рабочие (нет 404)
[ ] Нет ошибок в консоли (F12 → Console)
[ ] Скриншоты сделаны (desktop + mobile + функциональность)
```

### Проверка GA4

```
1. Открыть analytics.google.com
2. Перейти на Realtime
3. Открыть сайт в новой вкладке
4. Нажать на CTA кнопку
5. В Realtime должно появиться событие за ~2 секунды
```

### Проверка Google Sheets

```
1. Открыть Google Sheet (для заявок)
2. Перейти на contacts.html
3. Заполнить форму:
   - Name: Test User
   - Phone: +7 999 888 7766
   - Age: 14
   - Course: Python
4. Нажать "Записаться на пробное"
5. В Google Sheet должна появиться новая строка с данными
```

---

## Шаг 6: Мониторинг (после деплоя)

### Первая неделя

- [ ] Проверять GA4 events ежедневно
- [ ] Проверять заявки в Google Sheet
- [ ] Смотреть в консоль на наличие ошибок (F12)
- [ ] Собирать фидбек от пользователей

### Оптимизация

```
1. GA4: Настроить custom reports и conversions
2. Google Sheet: Добавить статусы заявок (new, contacted, trial_scheduled, paid)
3. Сайт: Добавить более интересные проекты (с изображениями)
4. Forms: Добавить валидацию (телефон, email)
5. SEO: Добавить robots.txt, sitemap.xml, structured data
```

---

## Скрипты для быстрого развёртывания

### Скрипт 1: Полная замена (bash)

```bash
#!/bin/bash
# save as: deploy.sh
# usage: ./deploy.sh G-XXXXXXXXXX "https://script.google.com/macros/s/YOUR_ID/useFunctionExecutionApi"

GA4_ID=$1
SCRIPT_URL=$2

if [ -z "$GA4_ID" ] || [ -z "$SCRIPT_URL" ]; then
    echo "Usage: ./deploy.sh GA4_ID SCRIPT_URL"
    exit 1
fi

echo "Replacing GA4_ID: $GA4_ID"
find . -name "*.html" -exec sed -i "s/{{GA4_ID}}/$GA4_ID/g" {} \;

echo "Replacing SCRIPT_URL: $SCRIPT_URL"
sed -i "s|{{SCRIPT_URL}}|$SCRIPT_URL|g" js/script.js

echo "Checking remaining placeholders..."
grep -r "{{GA4_ID}}" . --include="*.html" --include="*.js" && echo "ERROR: GA4_ID not fully replaced" || echo "✅ GA4_ID replaced"
grep -r "{{SCRIPT_URL}}" . --include="*.js" && echo "ERROR: SCRIPT_URL not fully replaced" || echo "✅ SCRIPT_URL replaced"

echo "Done!"
```

**Использование:**
```bash
chmod +x deploy.sh
./deploy.sh "G-YOUR_GA4_ID" "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/useFunctionExecutionApi"
```

### Скрипт 2: Проверка всех замен (bash)

```bash
#!/bin/bash
# save as: check.sh
# usage: ./check.sh

echo "Checking for unreplaced placeholders..."
echo ""

echo "GA4_ID:"
grep -r "{{GA4_ID}}" . --include="*.html" --include="*.js" || echo "✅ All replaced"

echo ""
echo "SCRIPT_URL:"
grep -r "{{SCRIPT_URL}}" . --include="*.js" || echo "✅ All replaced"

echo ""
echo "Done!"
```

**Использование:**
```bash
chmod +x check.sh
./check.sh
```

---

## Troubleshooting

### Проблема: GA4 события не отправляются

**Решение:**
1. Проверить, что GA4 ID установлен (не `{{GA4_ID}}`)
2. Открыть F12 → Network
3. Нажать на CTA кнопку
4. Должны появиться запросы к `google-analytics.com`
5. Если нет → проверить, что GA4 property создана и активна

### Проблема: Форма не отправляется

**Решение:**
1. Проверить, что `{{SCRIPT_URL}}` заменён в js/script.js
2. F12 → Network → Нажать на кнопку отправки
3. Должен появиться POST запрос к script.google.com
4. Проверить Google Sheet → должна появиться новая строка
5. Если ошибка CORS → настроить CORS в Google Apps Script

### Проблема: Burger меню не работает

**Решение:**
1. F12 → Console
2. Запустить:
   ```javascript
   document.querySelector('.burger').click();
   ```
3. Если ошибка → селектор неправильный (проверить HTML)
4. Если нет ошибки → проверить CSS класс `.menu.active`

---

## Команды для быстрого запуска

```bash
# 1. Запустить локальный сервер
python -m http.server 8000

# 2. Заменить плейсхолдеры
sed -i 's/{{GA4_ID}}/G-YOUR_GA4_ID/g' *.html

# 3. Проверить замены
grep -r "{{GA4_ID}}" . --include="*.html"

# 4. Git commit
git add .
git commit -m "Deploy: Replace placeholders"

# 5. Push на GitHub
git push origin main

# 6. Deploy на Vercel
vercel
```

---

## После развёртывания

1. **Уведомить** заказчика о живом URL
2. **Собрать** скриншоты (desktop + mobile)
3. **Написать** финальный отчёт
4. **Настроить** мониторинг GA4
5. **Продолжить** поддержку и оптимизацию

---

**Успешного развёртывания! 🚀**
