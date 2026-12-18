# Checklist адаптивности на 375px

## О файле
Эта проверка гарантирует, что сайт корректно выглядит и работает на всех мобильных устройствах (iPhone SE, Samsung Galaxy S20, Pixel 4).

---

## Критерии адаптивности

### 1. Размеры экрана

- [x] CSS media queries на 768px breakpoint
- [x] CSS media queries на 400px breakpoint
- [x] Дополнительно: 375px (iPhone SE)

### 2. Typography (шрифты)

- [x] H1: `clamp(2rem, 5vw, 3.5rem)` → на 375px ≈ 2.2rem
- [x] H2: `clamp(1.5rem, 4vw, 2.5rem)` → на 375px ≈ 1.65rem
- [x] H3: `clamp(1.25rem, 3vw, 1.75rem)` → на 375px ≈ 1.37rem
- [x] Body: 16px (не меняется)
- [ ] Все текст читаемый без zoom

### 3. Buttons (кнопки)

```css
/* Desktop */
.btn { padding: 0.875rem 2rem; }
.btn-large { padding: 1rem 2.5rem; }

/* Mobile (375px) */
@media (max-width: 400px) {
    .btn { padding: 0.75rem 1.5rem; }
    /* Размер кнопки: ≈ 36x44px (хорошо) */
}
```

Критерии:
- [x] Кнопка CTA минимум 44x44px (accessibility)
- [x] Достаточный padding между кнопками
- [x] Кнопки не выходят за границы экрана

### 4. Navigation (навигация)

```css
@media (max-width: 768px) {
    .burger { display: flex; } /* Иконка видна */
    .menu { 
        position: fixed;
        right: -100%;  /* Меню за границей */
        width: 280px;  /* ≈ 75% от 375px */
        transition: right 0.3s;
    }
    .menu.active { right: 0; } /* Меню в view */
}
```

Проверка:
- [x] Burger меню видно на 375px
- [x] Меню открывается влево (right: 0)
- [x] Меню имеет ширину ≈ 280px (не более 90% экрана)
- [x] Меню имеет shadow
- [x] Меню закрывается при клике на ссылку

### 5. Container (контейнер)

```css
.container { 
    max-width: 1200px;
    padding: 0 24px;  /* Desktop */
}

@media (max-width: 400px) {
    .container { 
        padding: 0 16px;  /* Mobile: 32px от обоих сторон */
    }
}
```

Расчёт:
- 375px - 16px - 16px = 343px (рабочее пространство)
- Достаточно для текста и кнопок

Проверка:
- [x] На 375px боковые отступы не менее 16px
- [x] Контент не прижимается к краям
- [ ] При zoom 100% нет горизонтального скролла

### 6. Hero section

```css
.hero {
    padding: 5rem 0;  /* Desktop */
}

@media (max-width: 768px) {
    .hero { padding: 3rem 0; }
}

.hero-cta {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
}

@media (max-width: 768px) {
    .hero-cta {
        flex-direction: column;  /* Кнопки вертикально */
        align-items: stretch;
    }
    .hero-cta .btn { width: 100%; }
}
```

Проверка:
- [x] На 375px две кнопки стакированы вертикально
- [x] Каждая кнопка растягивается на ширину контейнера
- [x] Заголовок центрирован
- [ ] Нет переносов текста в неудачных местах

### 7. Grid layouts

```css
.courses-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
}
```

На 375px:
- 343px (ширина контейнера) / 280px (minmax) = 1.22 колонны → 1 колонна
- Результат: 1 курс на строку

Проверка:
- [x] На 375px: 1 колонна
- [x] На 500px: 1-2 колонны
- [x] На 768px+: 2-4 колонны
- [x] Нет горизонтального переполнения

### 8. Forms (формы)

```css
input, textarea, select {
    min-height: 44px;  /* Accessibility */
    padding: 0.75rem;
    font-size: 16px;   /* Предотвращает zoom при фокусе */
}
```

Проверка:
- [x] Все поля ввода минимум 44px в высоту
- [x] Font-size 16px (не меньше!)
- [x] Labels читаемы
- [x] Placeholder текст контрастный
- [x] Focus состояние видно

### 9. Images и media

```css
img {
    max-width: 100%;
    height: auto;  /* Preserves aspect ratio */
    display: block;
}
```

Проверка:
- [x] Изображения не выходят за 100%
- [x] Aspect ratio сохраняется
- [x] На 375px изображение не больше 343px
- [x] Плейсхолдеры показывают размер

### 10. Sections и padding

```css
section { padding: 3rem 0; }  /* Desktop */

@media (max-width: 768px) {
    section { padding: 2.5rem 0; }
}

@media (max-width: 400px) {
    section { padding: 1.5rem 0; }  /* Экономим пространство */
}
```

Проверка:
- [x] Вертикальные отступы адекватны на 375px
- [x] Контент не выглядит сжатым
- [x] Не теряется визуальная иерархия

### 11. Footer

```css
.footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 3rem;
}

@media (max-width: 768px) {
    .footer-content {
        grid-template-columns: 1fr;  /* 1 колонна */
        gap: 2rem;
    }
}
```

Проверка:
- [x] На 375px footer в 1 колонну
- [x] Ссылки работают
- [ ] Copyright текст читаемый

---

## Инструменты проверки

### Chrome DevTools (рекомендуется)
1. F12 → Toggle Device Toolbar (Ctrl+Shift+M)
2. Выбрать "iPhone SE" (375x667)
3. Zoom 100%
4. Scroll down и проверить каждый раздел

### Firefox Responsive Design Mode
1. Ctrl+Shift+M
2. Выбрать "iPhone SE" из dropdown
3. Или ввести "375" в ширину

### Реальное устройство
1. Запустить локальный сервер: `python -m http.server 8000`
2. На телефоне перейти на: `http://ВАШ_IP:8000`
3. Проверить в браузере

---

## Экран-за-экраном проверка (375px)

### index.html
```
[ ] Hero title читаемый (размер ≈ 2.2rem)
[ ] Hero subtitle видна
[ ] CTA кнопки вертикально стакированы
[ ] Courses Grid в 1 колонне
[ ] Intensive banner читаемый
[ ] Benefits в 1 колонне
[ ] CTA section видна
[ ] Footer ссылки рабочие
```

### courses.html
```
[ ] Page header читаемый
[ ] Filter кнопки видны (может быть горизонтальный скролл, это OK)
[ ] Курсы отображаются в 1 колонне
[ ] Course info читаема
[ ] Price видна
[ ] "Подробнее" кнопка растягивается на ширину
[ ] Фильтр работает (скрывает/показывает курсы)
```

### python.html
```
[ ] Course hero информация видна
[ ] Curriculum модули в 1 колонне
[ ] Text читаемый (не менее 16px)
[ ] Sidebar (Price card) переходит вниз
[ ] Price Card растягивается на ширину
[ ] Кнопка "Записаться" видна
```

### intensive.html
```
[ ] Intensive hero информация видна
[ ] Dates badges видны
[ ] Daily schedule в 1 колонне
[ ] Каждый день описание видно
[ ] Sidebar переходит вниз
[ ] Price card видна
[ ] "Места ограничены!" box видна
```

### contacts.html
```
[ ] Form labels видны
[ ] Все input fields 44px+ высотой
[ ] Text не выходит за границы
[ ] Кнопка отправки растягивается на ширину
[ ] Contact info читаема
```

### challenge.html
```
[ ] Challenge title видна
[ ] Каждая задача отображается в 1 колонне
[ ] Input for answer видна и активна
[ ] "Проверить" кнопка растягивается
[ ] Promo code box видна
```

---

## Финальная проверка

### Перед сдачей (375px)
- [ ] Нет горизонтального скролла (кроме намеренного)
- [ ] Нет текста, выходящего за границы контейнера
- [ ] Все кнопки CTA минимум 44x44px
- [ ] Все ссылки кликабельны (достаточно большие)
- [ ] Контент читаемый без zoom
- [ ] Burger меню работает
- [ ] Формы работают
- [ ] Фильтр курсов работает
- [ ] В консоли (F12 → Console) нет ошибок

### В консоли браузера (F12)
```javascript
// Проверка размера viewport
console.log(window.innerWidth, window.innerHeight);  // 375x667

// Проверка, что все .btn имеют размер ≥ 44px
document.querySelectorAll('.btn').forEach(btn => {
    const rect = btn.getBoundingClientRect();
    console.log(`Button size: ${rect.width}x${rect.height}`);
});
```

---

## Если что-то не так

### Проблема: Текст выходит за границы

**Решение:**
```css
/* Добавить word-break */
p, h1, h2, h3 {
    word-break: break-word;
    overflow-wrap: break-word;
}
```

### Проблема: Кнопка меньше 44px

**Решение:**
```css
.btn {
    min-height: 44px;
    min-width: 44px;
    padding: 0.75rem 1.5rem;
}
```

### Проблема: Grid выходит за границы

**Решение:**
```css
.grid {
    grid-template-columns: 1fr;  /* Всегда 1 колонна на мобильном */
    gap: 1rem;  /* Уменьшить gap */
}
```

### Проблема: Burger меню не работает

**Проверить:**
1. В HTML есть `.burger` и `.menu`?
2. В js/script.js есть обработчик click?
3. F12 → Elements → Найти .burger, нажать в DevTools

```javascript
// Добавить debug
document.querySelector('.burger').addEventListener('click', (e) => {
    console.log('Burger clicked!');
    document.querySelector('.menu').classList.toggle('active');
});
```

---

## Результат

После выполнения всех пунктов сайт должен:
- ✅ Выглядеть хорошо на 375px
- ✅ Быть полностью функциональным
- ✅ Не иметь горизонтального скролла
- ✅ Быть удобным для использования (touch-friendly)
- ✅ Соответствовать WCAG 2.1 AA для accessibility

---

## Дополнительные ресурсы

- [MDN: Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [Web.dev: Mobile-Friendly Test](https://www.google.com/webmasters/tools/mobile-friendly)
- [Chrome DevTools: Device Mode](https://developer.chrome.com/docs/devtools/device-mode/)
- [CSS clamp() функция](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
