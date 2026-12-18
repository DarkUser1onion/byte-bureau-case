# Evidence Checklist — Чеклист доказательств для сдачи

**Дата:** 18 декабря 2026  
**Проект:** Байт-Бюро — Школа программирования

---

## 📋 Чеклист доказательств

### 1. Скриншоты сайта

- [ ] **Desktop 1920×1080**
  - [ ] Главная страница (index.html)
  - [ ] Страница курсов (courses.html)
  - [ ] Страница контактов (contacts.html) с формой

- [ ] **Mobile 375×667**
  - [ ] Главная страница (мобильная версия)
  - [ ] Burger меню открыто
  - [ ] Форма заявки на мобильном

### 2. GA4 Analytics

- [ ] **Real-time dashboard**
  - [ ] Показывает активных пользователей
  - [ ] Страницы просмотра в real-time

- [ ] **Events**
  - [ ] form_start event
  - [ ] form_submit event
  - [ ] button_click events

- [ ] **Conversions**
  - [ ] Сгенерированные лиды в Google Analytics

### 3. Google Sheets (База данных)

- [ ] **Sheet "leads"**
  - [ ] Заголовки колонок: Timestamp, Name, Phone, Age, Course, UTM_*
  - [ ] Минимум 1 тестовая заявка

- [ ] **Apps Script**
  - [ ] Deployment создан
  - [ ] Web App доступен (Anyone)
  - [ ] CORS настроен

### 4. Функциональность

- [ ] **Форма заявки**
  - [ ] Отправка данных работает
  - [ ] Success сообщение: "Готово! Заявка принята"
  - [ ] Валидация полей

- [ ] **Burger меню**
  - [ ] Открывается на 375px
  - [ ] Закрывается при клике
  - [ ] Ссылки работают

- [ ] **Фильтр курсов**
  - [ ] 12-14 фильтрует правильно
  - [ ] 15-17 фильтрует правильно
  - [ ] Анимация переключения

- [ ] **Challenge page**
  - [ ] 5 задач отображаются
  - [ ] Проверка ответа работает
  - [ ] Промокод показывается после прохождения
  - [ ] LocalStorage сохраняет прогресс

### 5. Дизайн и UX

- [ ] **Цветовая схема**
  - [ ] Фон #0d0d0d
  - [ ] Текст #ffffff
  - [ ] Акцент #ffc107
  - [ ] Контрастность WCAG AA+

- [ ] **Типографика**
  - [ ] Заголовки Cormorant Garamond
  - [ ] Текст Inter

- [ ] **Адаптивность**
  - [ ] Desktop 1200px+ работает
  - [ ] Tablet 768-1199px работает
  - [ ] Mobile 375-767px работает

### 6. Deployment

- [ ] **Vercel**
  - [ ] URL: https://byte-bureau-case.vercel.app/
  - [ ] Все страницы открываются
  - [ ] Нет 404 ошибок

- [ ] **GitHub**
  - [ ] Репозиторий создан
  - [ ] Код закоммичен
  - [ ] Ветка main защищена

### 7. Код и качество

- [ ] **HTML**
  - [ ] 10 страниц создано
  - [ ] Семантические теги
  - [ ] Meta tags заполнены

- [ ] **CSS**
  - [ ] ultra-premium.css существует
  - [ ] Нет критических ошибок
  - [ ] Mobile-first подход

- [ ] **JavaScript**
  - [ ] script.js работает
  - [ ] burger.js работает
  - [ ] courses-filter.js работает

- [ ] **Google Apps Script**
  - [ ] Code.gs развёрнут
  - [ ] doPost обрабатывает данные

### 8. SEO и мета-данные

- [ ] **Title tags**
  - [ ] Все страницы имеют уникальные title

- [ ] **Meta descriptions**
  - [ ] Все страницы имеют description

- [ ] **Favicon**
  - [ ] assets/icon.svg подключён
  - [ ] Отображается в браузере

---

## 📸 Инструкция по скриншотам

### Desktop (1920×1080)

1. Открыть сайт в Chrome
2. F11 (fullscreen)
3. Screenshot области: 1920×1080
4. Сохранить в screens/desktop.png

### Mobile (375×667)

1. F12 → Device Toolbar
2. Выбрать iPhone SE
3. Zoom 100%
4. Screenshot области: 375×667
5. Сохранить в screens/mobile.png

### GA4 Real-time

1. analytics.google.com
2. Realtime → Overview
3. Screenshot dashboard
4. Сохранить в screens/ga4-realtime.png

### Google Sheets

1. Открыть sheet с заявками
2. Показать колонки с данными
3. Screenshot таблицы
4. Сохранить в screens/google-sheets.png

---

## ✅ Финальный статус

| Критерий | Статус |
|----------|--------|
| Скриншоты | ⏳ |
| GA4 | ⏳ |
| Google Sheets | ⏳ |
| Функциональность | ⏳ |
| Дизайн | ⏳ |
| Deployment | ⏳ |
| Код | ⏳ |

**Итог:** ____________ / ____________ выполнено

---

**Version:** 1.0  
**Status:** Ready for Review  
**Дата:** 18 декабря 2026