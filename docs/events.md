# GA4-события по ТЗ-07

## Таблица событий

| Событие | Параметры | Где реализовано | Статус | Примечания |
|---------|-----------|----------------|--------|------------|
| **age_filter** | `age_group`: 'all' \| '12-14' \| '15-17'<br>`page_section`: 'courses' | `courses.html`<br>Функция `trackAgeFilter()` в `js/script.js` | ✅ Готово | Отправляется при клике на фильтр возраста |
| **cta_click** | `button_id`: string<br>`button_name`: string<br>`page_section`: string | Все страницы<br>Функция `trackCTAClick()` в `js/script.js` | ✅ Готово | Все CTA-кнопки имеют data-атрибуты |
| **form_start** | `form_id`: 'contact_form' | `contacts.html`<br>Функция `trackFormStart()` в `js/script.js` | ✅ Готово | Отправляется при первом фокусе на поле формы |
| **generate_lead** | `lead_source`: 'contact_form'<br>`request_id`: string<br>`course`: string | `contacts.html`<br>Функция `trackGenerateLead()` в `js/script.js` | ✅ Готово | Отправляется после успешного ответа от сервера |
| **form_error** | `error`: 'validation' \| 'server' \| 'network' | `contacts.html`<br>Функция `trackFormError()` в `js/script.js` | ✅ Готово | Валидация, ошибки сервера, сетевые ошибки |
| **challenge_complete** | `score`: 5 | `challenge.html`<br>Функция `trackChallengeComplete()` в `js/script.js` | ✅ Готово | Только при решении всех 5 задач |

---

## Детализация событий

### 1. age_filter
**Описание:** Пользователь выбирает фильтр по возрасту на странице курсов.

**Реализация:**
```javascript
// courses.html
<button class="filter-btn" data-age="12-14">12–14 лет</button>

// js/script.js
function trackAgeFilter(ageGroup) {
  gtag('event', 'age_filter', {
    age_group: ageGroup,
    page_section: 'courses'
  });
}
```

**Тестирование:** Кликнуть на любой фильтр на /courses.html, проверить в GA4 DebugView.

---

### 2. cta_click
**Описание:** Клик по любой кнопке с призывом к действию.

**Реализация:**
```html
<!-- Пример кнопки -->
<button class="cta-button" 
        data-button-id="hero_trial" 
        data-button-name="Записаться на пробное" 
        data-section="hero">
  Записаться на пробное занятие
</button>
```

**Тестирование:** Кликнуть на любую CTA-кнопку на сайте.

---

### 3. form_start
**Описание:** Первое взаимодействие с формой заявки в сессии.

**Реализация:**
```javascript
let formStartTracked = false;
function trackFormStart() {
  if (!formStartTracked) {
    gtag('event', 'form_start', { form_id: 'contact_form' });
    formStartTracked = true;
  }
}
```

**Тестирование:** Сфокусироваться на любом поле формы на /contacts.html.

---

### 4. generate_lead
**Описание:** Успешная отправка формы заявки.

**Реализация:**
```javascript
function trackGenerateLead(requestId, course) {
  gtag('event', 'generate_lead', {
    lead_source: 'contact_form',
    request_id: requestId,
    course: course
  });
}
```

**Тестирование:** Заполнить и отправить форму на /contacts.html.

---

### 5. form_error
**Описание:** Ошибка при отправке формы.

**Типы ошибок:**
- `validation` — не заполнены обязательные поля
- `server` — сервер вернул {ok: false}
- `network` — ошибка сети (fetch failed)

**Тестирование:** Попробовать отправить форму с пустыми полями.

---

### 6. challenge_complete
**Описание:** Решение всех 5 задач на странице challenge.

**Реализация:**
```javascript
function trackChallengeComplete(score) {
  gtag('event', 'challenge_complete', { score: score });
}
```

**Тестирование:** Решить все 5 задач на /challenge.html.

---

## Стандартные события GA4 (Enhanced Measurement)

| Событие | Описание | Статус |
|---------|----------|--------|
| page_view | Просмотр страницы | ✅ Автоматически |
| scroll | Прокрутка на 90% | ✅ Автоматически |
| click | Клик по исходящим ссылкам | ✅ Автоматически |
| file_download | Скачивание файлов | ⚠️ Нет файлов для скачивания |

---

## Проверка работы событий

1. **GA4 DebugView:**
   ```
   Настройки → DebugView
   ```

2. **Включить debug_mode:**
   ```html
   <!-- В head всех HTML-файлов -->
   gtag('config', 'G-GS09F8DF6E', { 'debug_mode': true });
   ```

3. **Тест-чеклист:**
   - [ ] age_filter (клик на фильтр на /courses.html)
   - [ ] cta_click (клик на любую кнопку)
   - [ ] form_start (фокус на поле формы)
   - [ ] generate_lead (успешная отправка формы)
   - [ ] form_error (ошибка валидации)
   - [ ] challenge_complete (решение 5 задач)

4. **После проверки:**
   Убрать `debug_mode: true` из production-кода.
