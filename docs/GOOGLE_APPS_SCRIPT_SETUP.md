# Google Apps Script Setup — Пошаговая инструкция

## Шаг 1: Подготовка Google Sheet

1. Открыть Google Sheet: https://docs.google.com/spreadsheets/d/1MG50DHhuF7OsVACl2KPTpL7qKvhdoVWhBPbTpUvA680/edit
2. Убедиться, что первый лист называется `leads` (если нет — переименовать)
3. **Первая строка должна содержать заголовки:**
   ```
   Timestamp | Name | Phone | Age | Course | UTM_Source | UTM_Medium | UTM_Campaign | UTM_Content | Status
   ```

## Шаг 2: Создание Google Apps Script

1. В Google Sheet нажать **Extensions** → **Apps Script**
2. Удалить весь код по умолчанию
3. Скопировать код из `apps-script/Code.gs` и вставить
4. Нажать **Save** (Ctrl+S)

## Шаг 3: Deploy как Web App

1. Нажать **Deploy** → **New deployment** (или выбрать существующий)
2. Параметры:
   - **Type:** Web app
   - **Execute as:** Твой аккаунт
   - **Who has access:** Anyone
3. Нажать **Deploy**
4. **Скопировать URL** из развёрнутого скрипта

## Шаг 4: Получить Deployment URL

После Deploy получишь URL вида:
```
https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx/useFunctionExecutionApi
```

Скопируй эту ссылку полностью.

## Шаг 5: Подставить URL в код

### В js/script.js (строка ~2-5):

Найди:
```javascript
const SCRIPT_URL = '{{SCRIPT_URL}}';
```

Замени на:
```javascript
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_URL/useFunctionExecutionApi';
```

### Или используй sed (bash):

```bash
cd /home/Whoami/Desktop/byte-bureau-case
sed -i 's|{{SCRIPT_URL}}|https://script.google.com/macros/s/YOUR_DEPLOYMENT_URL/useFunctionExecutionApi|g' js/script.js
```

## Шаг 6: Проверка CORS (если нужно)

Если форма не отправляется и видно ошибку CORS:

1. В Google Sheet нажать **Tools** → **Script editor**
2. Слева нажать **Project Settings** (иконка шестеренки)
3. Скопировать **Script ID**
4. Используй этот Script ID для deploy (если ещё не deploy-ена)

## Шаг 7: Тестирование

1. Открыть сайт (локально или на Vercel)
2. Перейти на страницу `contacts.html`
3. Заполнить форму:
   - Name: Test User
   - Phone: +7 999 888 7766
   - Age: 14
   - Course: Python
4. Нажать "Записаться на пробное"
5. Открыть Google Sheet
6. **Новая строка должна появиться в таблице leads**

## Если что-то не работает

### Ошибка: "SCRIPT_URL is not defined"
- Проверь, что URL подставлен в `js/script.js`
- Проверь, что нет `{{SCRIPT_URL}}` в коде

### Ошибка: 403 или 401 (Access Denied)
- Проверь, что Google Apps Script задеплоен как "Anyone"
- Обнови страницу (очисти кеш)

### Данные не попадают в Google Sheet
- Проверь, что имя листа = "leads" (важно!)
- Проверь, что заголовки на месте
- Посмотри в браузере F12 → Network, найди запрос к script.google.com
- Если нет запроса → {{SCRIPT_URL}} не заменён

### Ошибка: "Sheet not found"
- Убедись, что первый лист называется ровно "leads" (без пробелов)
- Переименуй лист если нужно: Right-click на вкладку → "Rename sheet"

## Команда для быстрой замены

```bash
# Замени YOUR_DEPLOYMENT_URL на реальный URL
SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_URL/useFunctionExecutionApi"
sed -i "s|{{SCRIPT_URL}}|$SCRIPT_URL|g" js/script.js
```

## Результат

После правильной настройки:
- Форма отправляется успешно
- В Google Sheet появляются новые строки с заявками
- Статус заявки = "new"
- Можешь обновлять статус вручную (new → contacted → trial_scheduled → paid)

---

**Готово! Формы работают. ✅**
