# Список скриншотов для сдачи проекта

## Требуемые скриншоты

### Desktop версия (1200+ px)

1. **index.html** (главная страница)
   - [ ] Hero секция с заголовком и кнопками CTA
   - [ ] Courses Preview (4 направления)
   - [ ] Intensive Banner
   - [ ] Benefits (4 преимущества)
   - [ ] CTA Section (внизу)
   - [ ] Footer

2. **courses.html** (все курсы)
   - [ ] Page Header
   - [ ] Filter Panel (фильтр по возрасту)
   - [ ] Все 4 курса отображаются
   - [ ] При фильтре "12-14" видны Python, Godot, Веб
   - [ ] При фильтре "15-17" видны все курсы

3. **python.html** (Python курс)
   - [ ] Course Hero с информацией
   - [ ] Curriculum (3 модуля)
   - [ ] Price Card в sidebar
   - [ ] Related Courses внизу

4. **intensive.html** (интенсив)
   - [ ] Intensive Hero с датами
   - [ ] Daily Schedule (7 дней)
   - [ ] Price Card
   - [ ] Urgent info box

5. **projects.html** (проекты)
   - [ ] Project Gallery (6 проектов)
   - [ ] Project Cards с информацией
   - [ ] CTA Section
   - [ ] Tags на проектах

6. **about.html** (о школе)
   - [ ] Team Section (учителя)
   - [ ] Methodology
   - [ ] Stats/Numbers
   - [ ] Contact Info

7. **contacts.html** (контакты/форма)
   - [ ] Form with all fields
   - [ ] Contact Info
   - [ ] Map (если есть)
   - [ ] Success Message (после отправки)

8. **challenge.html** (задача дня)
   - [ ] Challenge Hero
   - [ ] Task 1-5 отображаются
   - [ ] Input fields для ответов
   - [ ] Check Button
   - [ ] Promo code after completing

### Мобильная версия (375px)

1. **index.html** (375px)
   - [ ] Hero заголовок читаемый
   - [ ] CTA кнопки стакированы вертикально
   - [ ] Courses Grid в 1-2 колонне
   - [ ] Burger меню открывается
   - [ ] Текст не выходит за границы

2. **courses.html** (375px)
   - [ ] Filter кнопки горизонтально скролятся или стакируются
   - [ ] Course Cards в 1 колонне
   - [ ] Price information видна

3. **contacts.html** (375px)
   - [ ] Form inputs имеют достаточный размер (min 44x44px)
   - [ ] Labels читаемы
   - [ ] Кнопка Submit растягивается на ширину

### Функциональность

1. **Burger Menu** (мобильная версия)
   - [ ] Меню закрыто при загрузке
   - [ ] Нажатие иконки открывает меню
   - [ ] Меню закрывается при клике на ссылку
   - [ ] Плавная анимация

2. **Filter Courses** (courses.html)
   - [ ] Кнопка "Все курсы" активна по умолчанию
   - [ ] Нажатие на "12-14" скрывает ИИ курс
   - [ ] Нажатие на "15-17" показывает все курсы
   - [ ] Кнопка "Все курсы" восстанавливает исходный вид

3. **Form Submission** (contacts.html)
   - [ ] Заполнение всех полей
   - [ ] Нажатие "Записаться"
   - [ ] На консоли видна отправка данных
   - [ ] Success message отображается (или в Google Sheet появляется запись)

4. **Challenge Tasks** (challenge.html)
   - [ ] Все 5 задач отображаются
   - [ ] Вводится ответ
   - [ ] Нажимается "Проверить"
   - [ ] Показывается результат (правильно/неправильно)
   - [ ] После всех задач генерируется промокод

5. **GA4 Tracking** (все страницы)
   - [ ] Google Analytics показывает pageview события
   - [ ] Клики на CTA кнопки регистрируются
   - [ ] Real-time отчёт в GA4 показывает события

---

## Как сделать скриншоты

### Desktop
1. Открыть браузер на Full HD (1920x1080)
2. Zoom 100% (Ctrl+0)
3. F12 → Toggle Device Toolbar → отключить
4. Нажать Ctrl+Shift+S или F12 → Screenshot
5. Сохранить в папку `/screens`

### Мобильная (375px)
1. F12 → Toggle Device Toolbar (Ctrl+Shift+M)
2. Select iPhone SE / 375x667
3. F12 → Screenshot (может быть не полный, тогда вручную скролить)
4. Или использовать: Chrome DevTools → Capture node screenshot

### Скрипт для скриншотов (если есть Puppeteer)
```javascript
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Desktop
  await page.setViewport({width: 1200, height: 800});
  await page.goto('http://localhost:8000/index.html');
  await page.screenshot({path: 'screens/01-index-desktop.png'});
  
  // Mobile
  await page.setViewport({width: 375, height: 667});
  await page.goto('http://localhost:8000/index.html');
  await page.screenshot({path: 'screens/01-index-mobile.png'});
  
  await browser.close();
})();
```

---

## Структура скриншотов

```
screens/
├── desktop/
│   ├── 01-index.png
│   ├── 02-courses.png
│   ├── 03-python.png
│   ├── 04-intensive.png
│   ├── 05-projects.png
│   ├── 06-about.png
│   ├── 07-contacts.png
│   └── 08-challenge.png
├── mobile-375px/
│   ├── 01-index.png
│   ├── 02-courses.png
│   ├── 03-contacts.png
│   ├── 04-challenge.png
│   └── burger-menu.png
└── functional-tests/
    ├── filter-courses.png
    ├── form-submission.png
    ├── challenge-promo.png
    └── ga4-tracking.png
```

---

## Перед финальной сдачей

- [ ] Все скриншоты в высоком качестве (PNG 1920x1080 для desktop)
- [ ] Мобильные скриншоты на 375px
- [ ] Нет личной информации в скриншотах
- [ ] Нет ошибок в консоли браузера (F12)
- [ ] GA4 события видны в real-time (если GA4 ID установлен)
- [ ] Все ссылки работают
- [ ] Все текст читаемый и без глюков

---

## Дополнительно

Если нужны красивые скриншоты для портфолио:
1. Добавить тень и скругление (Figma, Photoshop)
2. Добавить компьютер/телефон mockup (используя Figma templates)
3. Добавить описание под каждым скриншотом

Инструменты:
- Figma: https://www.figma.com/
- Mockup generator: https://www.smartmockups.com/
- Screenshot tool: Flameshot (Linux), Snagit (Windows), Screenshot Path (Mac)
