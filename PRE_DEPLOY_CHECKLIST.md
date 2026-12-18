# ✅ Чеклист перед Deploy Google Apps Script

**Используйте этот чеклист ПЕРЕД развертыванием на Google Apps Script**

---

## 📋 Проверьте локально

### 1. HTML структура
- [ ] Откройте contacts.html в браузере
- [ ] Видны все поля формы:
  - [ ] Имя ребёнка (обязательное)
  - [ ] Телефон (опционально)
  - [ ] Email (опционально)
  - [ ] Возраст (обязательное)
  - [ ] Курс (обязательное)
  - [ ] Согласие на обработку (обязательное)

### 2. Валидация формы
- [ ] Попробуйте отправить пустую форму
- [ ] Должно показать ошибку: "Пожалуйста, укажите имя ребёнка"
- [ ] Заполните только имя
- [ ] Должно показать: "Пожалуйста, укажите телефон или email"
- [ ] Заполните имя + телефон, но не возраст
- [ ] Должно показать: "Пожалуйста, выберите возраст"

### 3. Console браузера
- [ ] Откройте F12 → Console
- [ ] Нет красных ошибок
- [ ] При попытке submit должны видеть network request
- [ ] Request должен быть JSON (Content-Type: application/json)

### 4. CSS оптимизация
- [ ] Откройте страницу на 375px (DevTools → iPhone mode)
- [ ] Текст не выходит за границы
- [ ] Кнопки правильно размещены
- [ ] "Отправить заявку" кнопка видна полностью

### 5. Дизайн
- [ ] Кнопки имеют красивую тень (box-shadow)
- [ ] При наведении кнопка поднимается (transform: translateY)
- [ ] Карточки курсов имеют премиальный вид

### 6. GA4 Integration
- [ ] F12 → Network tab
- [ ] При загрузке видны запросы к googletagmanager.com
- [ ] ID в URL: G-JW7BXWRL46
- [ ] debug_mode: true (видны логи GA4 в Console)

---

## 🔧 Код проверки перед Deploy

### Убедитесь что Code.gs содержит:

```javascript
✅ const SPREADSHEET_ID = '1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680'
✅ const SHEET_NAME = 'leads'
✅ function doPost(e) { ... }
✅ JSON.parse(e.postData.contents)
✅ ContentService.MimeType.JSON
✅ return { success: true, ... }
```

### Убедитесь что js/script.js содержит:

```javascript
✅ const formDataObj = { name, phone, email, age, course, utm_source, ... }
✅ body: JSON.stringify(formDataObj)
✅ 'Content-Type': 'application/json'
✅ if (result.success) { ... }
✅ showFormMessage('success', '...')
```

---

## 📌 Перед Deploy на Google Apps Script

### Шаг 1: Скопируйте Code.gs
```
✅ Откройте файл: /apps-script/Code.gs
✅ Выделите все (Ctrl+A)
✅ Скопируйте (Ctrl+C)
```

### Шаг 2: Создайте новый project
```
✅ Перейдите https://script.google.com
✅ Нажмите "Новый проект"
✅ Дайте имя: "Byte Bureau Form"
```

### Шаг 3: Вставьте код
```
✅ В редактор Google Apps Script вставьте Code.gs
✅ Нажмите Ctrl+S (сохранить)
✅ Убедитесь что ошибок нет (вверху справа, статус "Сохранено")
```

### Шаг 4: Deploy как Web App
```
✅ Нажмите кнопку "Deploy"
✅ Выберите "Новое развертывание" (New)
✅ Тип: Web app
✅ Execute as: [ваш аккаунт]
✅ Who has access: Anyone (ОБЯЗАТЕЛЬНО!)
✅ Нажмите Deploy
```

### Шаг 5: Скопируйте новый URL
```
✅ Скопируйте URL из deployment window
✅ Он должен выглядеть так:
   https://script.google.com/macros/s/AKfycb.../useFunctionExecutionApi
   
✅ ВАЖНО: /useFunctionExecutionApi (не /exec)
```

### Шаг 6: Вставьте URL в js/script.js
```
✅ Откройте /js/script.js
✅ Найдите строку: const scriptURL = '...'
✅ Замените на новый URL
✅ Сохраните файл
```

---

## 🧪 Финальный тест после Deploy

### Заполните форму:
```
Имя ребёнка: Тестовый
Телефон: +7 (495) 123-45-67
Email: test@example.com
Возраст: 10 лет
Курс: Python Starter
✅ Согласие: отмечено
```

### Результаты успеха:
- [ ] В браузере появилось: "Готово! Заявка принята. Мы свяжемся..."
- [ ] В Console нет ошибок
- [ ] Network tab показывает 200 OK на запрос к Apps Script
- [ ] Форма очищена

### Проверьте Google Sheet:
```
✅ Откройте Google Sheet (ID: 1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680)
✅ Перейдите на вкладку "leads"
✅ Последняя строка должна содержать вашу заявку:
   - timestamp: [дата-время]
   - name: Тестовый
   - phone: +7 (495) 123-45-67
   - email: test@example.com
   - age: 10 лет
   - course: Python Starter
   - status: new
```

### Проверьте GA4:
```
✅ Откройте https://analytics.google.com
✅ Property: G-JW7BXWRL46
✅ Перейдите в Real-time
✅ Должен видеть:
   - Event: form_submit
   - Event count: 1
   - Параметры с utm_source, utm_campaign, etc.
```

---

## 🚨 Если ошибка "Ошибка соединения"

### Проверьте:

1. **Network вкладка (F12)**
   - [ ] Запрос к Apps Script endpoint отправляется?
   - [ ] Какой статус ответа? (200, 403, 500?)
   - [ ] Какое содержимое ответа?

2. **Console вкладка**
   - [ ] Какая ошибка выводится?
   - [ ] Есть ли CORS ошибка?
   - [ ] Есть ли TypeError?

3. **Google Apps Script**
   - [ ] Deployment активен?
   - [ ] "Who has access" = Anyone?
   - [ ] В редакторе нет ошибок синтаксиса?

4. **Код проверка**
   - [ ] js/script.js использует JSON?
   - [ ] Code.gs парсит JSON?
   - [ ] URL в js/script.js содержит /useFunctionExecutionApi?

### Решения:

**Если 403 ошибка:**
- Проверьте "Who has access" = Anyone
- Создайте новый deployment

**Если 500 ошибка:**
- В Google Apps Script Console смотрите логи
- Проверьте SPREADSHEET_ID правильный
- Проверьте SHEET_NAME = 'leads' существует

**Если CORS ошибка:**
- Это нормально (браузер блокирует, но данные идут в Google)
- Проверьте Google Sheet на наличие новой записи

**Если JSON parsing ошибка:**
- Убедитесь что js/script.js отправляет Content-Type: application/json
- Убедитесь что body = JSON.stringify()

---

## ✅ Всё готово!

Если прошли все пункты этого чеклиста — сайт готов к сдаче.

**Следующие шаги:**
1. Собрать скриншоты (desktop + mobile)
2. Скриншот GA4 Realtime с event
3. Скриншот Google Sheet с данными
4. Отправить на проверку

**Время на Deploy + тестирование:** 15-20 минут
