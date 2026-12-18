# Список GA4-событий

Все кастомные события, отслеживаемые на сайте Байт-Бюро.

## 1. age_filter

**Описание:** Пользователь кликнул по фильтру возраста на странице курсов.

**Параметры:**
- `age_group` (string): 'all' | '12-14' | '15-17'
- `page_section` (string): 'courses'

**Где реализовано:**
- Файл: `js/script.js`, функция `trackAgeFilter()`
- Страница: `courses.html`

**Пример:**
```javascript
gtag('event', 'age_filter', {
  age_group: '12-14',
  page_section: 'courses'
});
```

---

## 2. cta_click

**Описание:** Клик по любой CTA-кнопке (call-to-action).

**Параметры:**
- `button_id` (string): уникальный идентификатор кнопки
- `button_name` (string): название кнопки
- `page_section` (string): секция страницы

**Где реализовано:**
- Файл: `js/script.js`, функция `trackCTAClick()`
- Страницы: все

**Примеры кнопок:**
- `hero_trial` — "Записаться на пробное" на главной
- `course_python` — "Подробнее Python"
- `intensive_enroll` — "Записаться на интенсив"

**Пример:**
```javascript
gtag('event', 'cta_click', {
  button_id: 'hero_trial',
  button_name: 'Записаться на пробное',
  page_section: 'hero'
});
```

---

## 3. form_start

**Описание:** Первое взаимодействие с полем формы (один раз за сессию).

**Параметры:**
- `form_id` (string): 'contact_form'

**Где реализовано:**
- Файл: `js/script.js`, функция `trackFormStart()`
- Страница: `contacts.html`

**Пример:**
```javascript
gtag('event', 'form_start', {
  form_id: 'contact_form'
});
```

---

## 4. generate_lead

**Описание:** Успешная отправка формы заявки (после ответа {"ok":true} от сервера).

**Параметры:**
- `lead_source` (string): 'contact_form'
- `request_id` (string): уникальный ID заявки
- `course` (string): выбранный курс

**Где реализовано:**
- Файл: `js/script.js`, функция `trackGenerateLead()`
- Страница: `contacts.html`

**Пример:**
```javascript
gtag('event', 'generate_lead', {
  lead_source: 'contact_form',
  request_id: 'REQ-ABC123-456DEF',
  course: 'python'
});
```

---

## 5. form_error

**Описание:** Ошибка при отправке формы (валидация, сервер, сеть).

**Параметры:**
- `error` (string): 'validation' | 'server' | 'network'

**Где реализовано:**
- Файл: `js/script.js`, функция `trackFormError()`
- Страница: `contacts.html`

**Примеры ошибок:**
- `validation` — не заполнены обязательные поля
- `server` — сервер вернул ошибку ({"ok":false})
- `network` — проблемы с сетью (fetch failed)

**Пример:**
```javascript
gtag('event', 'form_error', {
  error: 'validation'
});
```

---

## 6. challenge_complete

**Описание:** Все 5 задач решены правильно на странице "Задача дня".

**Параметры:**
- `score` (number): 5 (всегда 5, так как событие отправляется только при полном решении)

**Где реализовано:**
- Файл: `js/script.js`, функция `trackChallengeComplete()`
- Страница: `challenge.html`

**Пример:**
```javascript
gtag('event', 'challenge_complete', {
  score: 5
});
```

---

## Стандартные события GA4

Эти события работают автоматически через Enhanced Measurement (не требуют кода):

- **page_view** — просмотр страницы
- **scroll** — прокрутка страницы на 90%
- **click** — клик по исходящим ссылкам
- **file_download** — скачивание файлов (если добавятся)
- **video_start, video_progress, video_complete** — если будет видео

---

## Таблица событий для анализа

| Событие           | Параметры                                | Цель анализа                              |
|-------------------|------------------------------------------|-------------------------------------------|
| age_filter        | age_group, page_section                  | Какой возраст популярнее                  |
| cta_click         | button_id, button_name, page_section     | Эффективность CTA                         |
| form_start        | form_id                                  | Конверсия в начало заполнения             |
| generate_lead     | lead_source, request_id, course          | Количество заявок, популярные курсы       |
| form_error        | error                                    | Проблемы с формой                         |
| challenge_complete| score                                    | Вовлечённость, эффективность промокода    |

---

## Проверка событий

1. Откройте [GA4 DebugView](https://support.google.com/analytics/answer/7201382)
2. На сайте включен `debug_mode: true` в gtag config
3. События должны появляться в реальном времени
4. После проверки удалите `debug_mode` из production-кода
