# Google Analytics 4 Events

## GA4 ID
**G-JW7BXWRL46**

## Отслеживаемые события

### 1. form_start
**Когда:** Когда пользователь кликает на первое поле формы
**Параметры:**
```javascript
{
  form_id: 'contact_form'
}
```
**Код:** js/script.js, функция trackFormStart()

### 2. form_submit
**Когда:** При успешной отправке формы
**Параметры:**
```javascript
{
  course: 'Python',
  event_category: 'engagement'
}
```
**Код:** js/script.js, функция trackGenerateLead()

### 3. form_error
**Когда:** При ошибке заполнения или отправки формы
**Параметры:**
```javascript
{
  error: 'validation' | 'server' | 'network'
}
```
**Код:** js/script.js, функция trackFormError()

### 4. view_item
**Когда:** Просмотр страницы курса
**Параметры:**
```javascript
{
  items: [{
    item_id: 'python',
    item_name: 'Python',
    item_category: 'Course'
  }]
}
```
**Код:** js/script.js

### 5. view_item_list
**Когда:** Просмотр списка курсов
**Параметры:**
```javascript
{
  items: Array,
  item_list_name: 'Courses'
}
```
**Код:** js/script.js

### 6. generate_lead
**Когда:** Успешная отправка заявки
**Параметры:**
```javascript
{
  currency: 'RUB',
  value: 6200,
  course: 'Python'
}
```
**Код:** js/script.js

## Настройка в HTML

На всех страницах подключена GA4:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JW7BXWRL46"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-JW7BXWRL46', { 'debug_mode': true });
</script>
```

## Debug режим

В текущей версии включён debug_mode: true для разработки.

**Как отключить для production:**
```javascript
gtag('config', 'G-JW7BXWRL46', { 'debug_mode': false });
```

## Тестирование

1. Откройте Google Analytics 4 → Real-time
2. Заполните форму на contacts.html
3. Вы должны увидеть события в Real-time

## Проверка UTM параметров

События автоматически передают:
- utm_source
- utm_medium
- utm_campaign
- utm_content

Это помогает отслеживать источник трафика.
