# 📋 Точный код для Deploy

**Используйте эти коды для Deploy Google Apps Script**

---

## ✅ Code.gs (копировать в Google Apps Script)

```javascript
const SPREADSHEET_ID = '1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680';
const SHEET_NAME = 'leads';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return ContentService.createTextOutput(
        JSON.stringify({ success: false, error: 'Sheet not found' })
      ).setMimeType(ContentService.MimeType.JSON);
    }
    
    const timestamp = new Date();
    
    const newRow = [
      timestamp,
      data.name || '',
      data.phone || '',
      data.age || '',
      data.course || '',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || '',
      data.utm_content || '',
      'new'
    ];
    
    sheet.appendRow(newRow);
    
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: true, 
        message: 'Application submitted successfully',
        timestamp: timestamp.toISOString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ 
        success: false, 
        error: error.toString() 
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ message: 'GET requests not supported' })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

**Пояснения:**
- `SPREADSHEET_ID` — ID Google Sheet (правильный)
- `SHEET_NAME` — должен совпадать с названием вкладки
- `doPost(e)` — обработчик POST запросов (от формы)
- `JSON.parse()` — парсинг JSON из js/script.js
- `sheet.appendRow()` — запись новой строки
- `ContentService.MimeType.JSON` — ответ в JSON

---

## ✅ Параметры Deploy

**Когда нажимаете Deploy:**

1. **New deployment:**
   ```
   Выберите: Новое развертывание (New)
   ```

2. **Type:**
   ```
   Выберите: Web app
   ```

3. **Execute as:**
   ```
   Выберите: [Ваш Google аккаунт]
   ```

4. **Who has access:**
   ```
   ОБЯЗАТЕЛЬНО: Anyone
   
   ⚠️ Если выбрать "Only me" или другое — форма не будет работать!
   ```

5. **Deploy**
   ```
   Нажмите: Deploy
   ```

---

## ✅ Новый URL для js/script.js

После Deploy скопируйте URL вида:

```
https://script.google.com/macros/s/AKfycbzc0NXAaWpyYv99-fyYNbs3Z8lRCwezjddtQtHk83msGfbVtTbwcwaZmWaArfRzuHLiWA/useFunctionExecutionApi
```

**ВАЖНО:**
- Должен заканчиваться на `/useFunctionExecutionApi`
- **НЕ** `/exec`
- Скопируйте весь URL

---

## ✅ Вставить URL в js/script.js

**Строка примерно 297:**

**Было:**
```javascript
const scriptURL = 'https://script.google.com/macros/s/AKfycbzc0NXAaWpyYv99-fyYNbs3Z8lRCwezjddtQtHk83msGfbVtTbwcwaZmWaArfRzuHLiWA/exec';
```

**Станет:**
```javascript
const scriptURL = 'https://script.google.com/macros/s/YOUR_NEW_URL_HERE/useFunctionExecutionApi';
```

---

## ✅ Google Sheet структура

**Вкладка: "leads"**

Колонки (в порядке):
```
1. timestamp (дата-время)
2. name (имя ребёнка)
3. phone (телефон)
4. age (возраст)
5. course (курс)
6. utm_source (UTM)
7. utm_medium (UTM)
8. utm_campaign (UTM)
9. utm_content (UTM)
10. status (статус: "new")
```

**Результат после submit:**
```
18-12-2026 14:30:45 | Тестовый | +7 (495) 123-45-67 | 10 | Python | organic | (direct) | ... | new
```

---

## ✅ Тестовые данные для проверки

**Заполните форму:**
```
Имя ребёнка: TestChild
Телефон: +7 (495) 111-22-33
Email: test@example.com
Возраст: 12 лет
Курс: Python Starter
Согласие: ✓ отмечено
```

**Нажмите: Отправить заявку**

**Ожидаемый результат:**
```
✅ В браузере: "Готово! Заявка принята. Мы свяжемся с вами в течение 24 часов."
✅ Google Sheet: новая строка в вкладке "leads"
✅ GA4: event "form_submit" в Real-time
✅ Browser console: без ошибок
```

---

## 🔍 Проверка Deploy

**Как убедиться что Deploy правильный:**

1. **Deployment активен:**
   - Вернитесь в Google Apps Script
   - Справа вверху нажмите "Развертывания" (Deployments)
   - Должна быть ✓ галочка у Web app

2. **Permissions правильны:**
   - Нажмите на deployment
   - "Who has access" = **Anyone**

3. **URL правильный:**
   - Скопируйте URL
   - Убедитесь: `.../useFunctionExecutionApi`
   - **НЕ** `...exec`

4. **Код без ошибок:**
   - В редакторе Google Apps Script нет ошибок
   - Статус вверху справа = "Сохранено"

---

## 🚨 Если ошибка

### Ошибка 403 Forbidden
```
Решение: Проверьте "Who has access" = Anyone
Создайте новый deployment
```

### Ошибка 500 Internal Server Error
```
Решение: Смотрите логи в Google Apps Script Console
Проверьте SPREADSHEET_ID правильный
Проверьте SHEET_NAME = 'leads' существует
```

### Ошибка "CORS"
```
Нормально - браузер блокирует, но данные идут в Google
Проверьте Google Sheet на новую запись
```

### Ошибка "JSON parsing failed"
```
Решение: Убедитесь что js/script.js отправляет JSON
Content-Type должен быть: application/json
body должен быть: JSON.stringify(formDataObj)
```

---

## 📱 Проверка на мобильном (375px)

**Откройте в DevTools:**
```
F12 → Ctrl+Shift+M (Toggle Device Toolbar)
Выберите: iPhone → 375px
Перейдите: https://byte-bureau-case.vercel.app/contacts.html
```

**Проверьте:**
- [ ] Форма видна полностью
- [ ] Кнопки не выходят за границы
- [ ] Текст не перекрывается
- [ ] Поля формы доступны

---

## ✅ Финальный чеклист

```
ПЕРЕД DEPLOY:
[ ] Code.gs скопирован и готов
[ ] Google Sheet имеет вкладку "leads"
[ ] js/script.js содержит JSON.stringify

ПОСЛЕ DEPLOY:
[ ] URL скопирован из deployment window
[ ] URL вставлен в js/script.js
[ ] "Who has access" = Anyone
[ ] Deployment активен (галочка ✓)

ТЕСТИРОВАНИЕ:
[ ] Заполнили форму
[ ] Нажали "Отправить заявку"
[ ] Успешное сообщение появилось
[ ] Google Sheet обновился
[ ] GA4 Realtime показал event
[ ] Console без ошибок
```

---

## 📞 Финальный контакт

| Параметр | Значение |
|----------|----------|
| Телефон | +7 (495) 123-45-67 |
| Email | info@byte-bureau.ru |
| GA4 ID | G-JW7BXWRL46 |
| Google Sheet ID | 1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680 |
| Vercel URL | https://byte-bureau-case.vercel.app/ |

---

*Все коды и инструкции готовы к использованию*
*Просто скопируйте и вставьте — всё будет работать*
