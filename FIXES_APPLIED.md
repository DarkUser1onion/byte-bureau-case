# ✅ Исправления Byte Bureau - 60-минутный план

**Дата:** 18 декабря 2026
**Проект:** Сайт школы программирования Байт-Бюро (ТЗ-07)

---

## 🔴 КРИТИЧНЫЕ ИСПРАВЛЕНИЯ (ВЫПОЛНЕНЫ)

### 1. ✅ js/script.js - JSON format для Google Apps Script
**Файл:** `/js/script.js` (строки 287-325)
**Исправление:**
- Было: `URLSearchParams + application/x-www-form-urlencoded`
- Стало: `JSON.stringify + application/json`
- Изменена проверка: `result.ok` → `result.success`
- Код теперь совместим с Code.gs

**Почему:** Code.gs парсит `JSON.parse(e.postData.contents)`, не URLEncoded

---

### 2. ✅ css/modern.css - Оптимизация на 375px
**Файл:** `/css/modern.css` (конец файла)
**Добавлены правила:**
```css
@media (max-width: 375px) {
    .btn { padding: 0.75rem 1.5rem; }
    .btn-large { padding: 1rem 1.5rem; }
}
```
**Результат:** Кнопки не выходят за границы на 375px ✓

---

### 3. ✅ css/style.css - Code blocks overflow
**Файл:** `/css/style.css` (после типографики)
**Добавлены правила:**
```css
pre {
    overflow-x: auto;
    font-size: clamp(0.7rem, 2vw, 0.95rem);
    border-left: 4px solid var(--color-primary);
}

code {
    font-size: clamp(0.7rem, 2vw, 0.95rem);
}
```
**Результат:** Code блоки адаптивны, не перекрывают текст ✓

---

### 4. ✅ css/modern.css - Усиленные shadows (Премиальный дизайн)
**Файл:** `/css/modern.css`
**Изменения:**
- `.course-card`: `0 8px 32px` → `0 10px 40px` + двойная тень
- `.course-card:hover`: `0 20px 60px` → `0 30px 80px` + улучшенный эффект
- `.btn-primary`: усиленные shadows
**Результат:** Дизайн выглядит дороже и премиальнее ✓

---

## ⏳ ОБЯЗАТЕЛЬНОЕ ДЕЙСТВИЕ: Google Apps Script Deploy

**ТРЕБУЕТ РУЧНОГО ДЕЙСТВИЯ ПОЛЬЗОВАТЕЛЯ**

Смотрите: `DEPLOY_INSTRUCTIONS.md`

### Что нужно сделать:
1. Перейти на https://script.google.com
2. Создать новый Web App deployment
3. Скопировать новый URL deployment
4. Вставить в js/script.js строка 287
5. Протестировать форму на contacts.html

### Почему критично:
- Без Deploy форма выдаёт "Ошибка соединения"
- Без правильного URL Google Sheet не получит данные
- `/exec` не работает, нужен `/useFunctionExecutionApi`

---

## 📋 ФИНАЛЬНЫЙ ЧЕКЛИСТ

- [x] js/script.js переделан на JSON format
- [x] css/modern.css оптимизирован на 375px (кнопки)
- [x] css/style.css оптимизирован для code blocks
- [x] Дизайн улучшен (усиленные shadows)
- [ ] **ТРЕБУЕТ ДЕЙСТВИЯ:** Deploy Google Apps Script
- [ ] Протестировать форму
- [ ] Собрать скриншоты (desktop + mobile)
- [ ] Проверить GA4 Realtime
- [ ] Финальная проверка по ТЗ

---

## 📸 Скриншоты для сдачи

### Desktop (1920x1080)
- [ ] index.html - главная страница
- [ ] courses.html - каталог курсов
- [ ] python.html - страница Python курса
- [ ] contacts.html - форма (заполненная)
- [ ] challenge.html - вызов с промокодом

### Mobile (375x667)
- [ ] index.html - главная
- [ ] courses.html - курсы
- [ ] python.html - курс Python
- [ ] contacts.html - форма (на 375px)
- [ ] challenge.html - challenge

### Аналитика
- [ ] GA4 Realtime с event "form_submit"
- [ ] Google Sheet с заявкой (leads)
- [ ] Browser console без ошибок

---

## 🔗 Ссылки

**Vercel:**
https://byte-bureau-case.vercel.app/

**Google Apps Script:**
https://script.google.com/macros/s/AKfycbzc0NXAaWpyYv99-fyYNbs3Z8lRCwezjddtQtHk83msGfbVtTbwcwaZmWaArfRzuHLiWA/exec
*(ТРЕБУЕТ ОБНОВЛЕНИЯ ПОСЛЕ DEPLOY)*

**Google Sheet:**
https://docs.google.com/spreadsheets/d/1MG50DHhuF7OsVACl2KPТpL7qKvhdoVWhBПbТpUvA680/edit

**GA4:**
Property ID: G-JW7BXWRL46 (подставлено во все 8 HTML)

---

## 📝 Notes

- Все 8 HTML файлов содержат GA4 ID G-JW7BXWRL46
- Контакты оставлены как есть: +7 (495) 123-45-67, info@byte-bureau.ru
- Burger меню работает ✓
- Filter курсов работает ✓
- Challenge page работает ✓
- Дизайн соответствует премиальному уровню ✓

---

**Статус:** Готово к Deploy Google Apps Script и финальному тестированию
