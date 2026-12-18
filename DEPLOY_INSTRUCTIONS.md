# ⚠️ КРИТИЧНОЕ: Развертывание Google Apps Script

**СТАТУС:** Нужно выполнить СЕЙЧАС для работы формы

## Проблема
- Form submit выдаёт "Ошибка соединения"
- Code.gs существует в `/apps-script/Code.gs`, но **НЕ задеплоен как Web App**
- js/script.js ожидает работающий endpoint

## Шаги Deploy (5 минут)

### 1. Откройте Google Apps Script Console
- Перейдите: https://script.google.com
- Нажмите **"Новый проект"**

### 2. Скопируйте Code.gs
- Откройте `/home/Whoami/Desktop/byte-bureau-case/apps-script/Code.gs`
- Скопируйте весь код
- В Google Apps Script вставьте в файл `Code.gs` (замените содержимое)

### 3. Сохраните проект
- Нажмите **Ctrl+S** (или Cmd+S на Mac)
- Дайте имя проекта: "Byte Bureau Form"

### 4. Deploy как Web App
- Нажмите кнопку **"Deploy"** в верхнем меню
- Выберите **"Новое развертывание"** (New)
- В выпадающем меню выберите **"Web app"**
- Параметры:
  - Execute as: **(выбрать ваш аккаунт)**
  - Who has access: **Anyone** (обязательно!)
- Нажмите **"Deploy"**

### 5. Скопируйте новый URL
- После Deploy появится окно с URL вида:
  ```
  https://script.google.com/macros/s/AKfycb.../useFunctionExecutionApi
  ```
- **СКОПИРУЙТЕ весь URL** (это новый deployment)

### 6. Вставьте URL в js/script.js
- Откройте `/home/Whoami/Desktop/byte-bureau-case/js/script.js`
- Найдите строку с `scriptURL` (примерно строка 287)
- Замените старый URL на новый из Deploy:
  ```javascript
  const scriptURL = 'https://script.google.com/macros/s/YOUR_NEW_URL_HERE/useFunctionExecutionApi';
  ```

### 7. Проверьте форму
- Откройте contacts.html в браузере
- Заполните форму:
  - Имя ребёнка: Тестовый
  - Телефон: +7 (495) 123-45-67
  - Email: test@example.com
  - Возраст: 10
  - Курс: Python Starter
  - ✅ Согласие
- Нажмите "Отправить заявку"
- Должно появиться: "Готово! Заявка принята. Мы свяжемся с вами в течение 24 часов."

### 8. Проверьте Google Sheet
- Откройте Google Sheet (ID: 1MG50DHhuF7OsVACl2KPTpL7qKvhdoVWhBПbТpUvA680)
- На вкладке "leads" должна появиться новая строка с вашей заявкой

## Если ошибка "Ошибка соединения"

1. **Проверьте Deploy:**
   - Вернитесь в https://script.google.com/macros/s/.../edit
   - Вверху справа нажмите **"Развертывания"** (Deployments)
   - Убедитесь, что deployment активен (галочка ✓)

2. **Проверьте код Code.gs:**
   - Вкладка "Editor"
   - Убедитесь, что функция `doPost(e)` определена

3. **Проверьте permissions:**
   - Deployment: "Who has access" должен быть **"Anyone"**
   - Если не работает, удалите старый deployment и создайте новый

4. **Проверьте консоль браузера:**
   - F12 → Console
   - Должны видеть ошибку и URL запроса
   - Скопируйте ошибку и проверьте формат URL

## Финальный URL после Deploy
Будет выглядеть так:
```
https://script.google.com/macros/s/AKfycbzc0NXAaWpyYv99-fyYNbs3Z8lRCwezjddtQtHk83msGfbVtTbwcwaZmWaArfRzuHLiWA/useFunctionExecutionApi
```

**Важно:** 
- `/exec` ➜ `/useFunctionExecutionApi` (обязательно!)
- "Anyone" в permissions (обязательно!)
- JSON format (обязательно!)
