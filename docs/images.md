# Изображения и асеты проекта

## Структура assets/

```
assets/
├── icon.svg                      # Favicon сайта
├── decorative-shapes.svg         # Декоративные элементы
├── hero-pattern.svg              # Паттерн для hero
├── home_page.png                 # Скриншот главной
├── course_page.png               # Скриншот страницы курса
├── contacts_page.png             # Скриншот контактов
├── Space_Escape.png              # Изображение проекта
├── Weather_analyzer.png          # Изображение проекта
├── School_Assistant.jpg          # Изображение проекта
├── Emotion_recognizer.jpg        # Изображение проекта
└── Labyrinth_with_traps.jpg      # Изображение проекта
```

## Описание файлов

### SVG элементы
- **icon.svg** - Пиксель-стиль иконка (красный, 16x16)
- **decorative-shapes.svg** - Круговые декоративные элементы с градиентом
- **hero-pattern.svg** - Геометрический паттерн для фона hero

### Screenshots
- **home_page.png** - Главная страница (для документации)
- **course_page.png** - Страница курса Python
- **contacts_page.png** - Контактная страница с формой

### Проекты (используются на projects.html)
- **Space_Escape.png** - Космическая игра
- **Weather_analyzer.png** - Анализатор погоды
- **School_Assistant.jpg** - Ассистент школы
- **Emotion_recognizer.jpg** - Распознаватель эмоций
- **Labyrinth_with_traps.jpg** - Лабиринт с ловушками

## Оптимизация

Все изображения оптимизированы для веба:
- PNG: сжатие без потерь
- JPG: качество 80-90%
- SVG: векторные элементы минимального размера

## Favicon

На все страницы добавлены:
```html
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon.svg">
```

## Использование в коде

```css
/* Фоновые изображения в css */
background-image: url('../assets/hero-pattern.svg');
```

```html
<!-- Прямое использование в HTML -->
<img src="assets/Space_Escape.png" alt="Space Escape">
```

Все пути относительные и работают как на локальном хосте, так и на Vercel.
