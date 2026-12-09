---
name: yalit-code-style
description: Code style and architecture conventions of the Yalit project (Eleventy + Preact JSX SSG, indented Sass, vanilla JS with global GSAP/Swiper/Fancybox). Covers class naming (block--element_sub, -modifier, is_state), file/folder structure, component naming, Sass and JS patterns. Use whenever creating or editing any .jsx, .sass, .js file, page, layout or component in this project.
---

# Стиль кода проекта Yalit

Стек: Eleventy 3 + Preact JSX (рендер в статический HTML, без клиентского React), Sass (indented syntax), ванильный JS. Библиотеки (`gsap`, `ScrollTrigger`, `SplitText`, `Swiper`, `Fancybox`, `PopupManager`, `Inputmask`) подключены глобально через `src/assets/js/main.libs.js` — **не импортировать их** в компонентах.

JSX здесь — только шаблон разметки. Никаких хуков, state, `onClick`. Всё поведение — в отдельном `.js` файле компонента.

## 1. Структура папок

```
src/
├── pages/            # страницы, export default function
├── layouts/          # HeroLayout, HotelLayout..., PascalCase.jsx
├── templates/        # BaseHtml.jsx
├── components/
│   ├── _ui/          # атомы: button, card, accordion, dropdown, labels, is_cascade
│   ├── block/        # Block, Block_List, Block_image_text, Block_banner...
│   │   └── _ui/      # части блока: block--head, block--actions, block--filter...
│   ├── content/      # контентные секции (article, faq, contacts...)
│   │   └── custom/   # уникальные секции (book, info-slider, hotel-group...)
│   ├── form/inputs/  # input_select, input_date...
│   └── header/ footer/ popups/ swiper/ map/ ...
├── shared/           # данные: meta-pages.js, footer-nav.js
├── scripts/          # общие JS-утилиты (overflow-nav.js)
├── assets/css/       # main.sass + utils/ (variables, colors, context, typography...)
└── assets/js/        # main.js (импорт всех js компонентов), main.libs.js
```

Один компонент = одна папка с одинаковым именем файлов:

```
components/content/custom/book/
├── book.jsx     # разметка
├── book.sass    # стили
└── book.js      # поведение (если нужно)
```

Если имя `.js` совпадает с `.jsx` и мешает — разметку называют `name-comp.jsx` (`header-comp.jsx` + `header.js`, `booking-comp.jsx` + `booking.js`). Документация к блоку — `name.md` рядом (описание классов-модификаторов на русском).

### Регистрация нового компонента

1. Sass — добавить `@import` в `src/assets/css/main.sass` в нужную секцию (`// ui`, `//block`, `//form`, `// components`, `// content`, `//custom`).
2. JS — добавить `import '../../components/.../name.js';` в `src/assets/js/main.js` в соответствующую секцию.
3. Новая страница — запись в `src/shared/meta-pages.js` (`{ title, description, path }`).

## 2. Именование CSS-классов (главное)

Своя БЭМ-подобная схема. Разделители строго такие:

| Что | Синтаксис | Примеры |
|-----|-----------|---------|
| Блок | `name`, составные — через `_` для семейства `block`, через `-` для custom | `block`, `block_list`, `block_image_text`, `card`, `info-slider`, `hotel-group` |
| Элемент | `block--element` (двойной дефис) | `block--wrapper`, `block--head`, `card--image`, `book--stage`, `header--main` |
| Подэлемент | `block--element_sub` (подчёркивание) | `block--head_title`, `card--list_item`, `nav--item_link`, `info-slider--line_fill` |
| Декор/доп. часть блока | `block_part` | `info-slider_decor`, `hotel-group_slider` |
| Модификатор блока | `block-modifier` (одинарный дефис) | `block_list-slider`, `block_image_text-reversed`, `button-filled-primary`, `header-transparent` |
| Свободный модификатор | `-modifier` (начинается с дефиса) | `-theme-accent`, `-theme-dark`, `-centered`, `-right`, `-desk`, `-mob` |
| Состояние | `is_state` | `is_active`, `is_open`, `is_disabled`, `is_cascade` |
| Обёртка контентной секции | `content_name` | `content_book`, `content_gallery`, `content_special` |
| Класс страницы (на body) | `page-name` | `page-main`, `page-main-hotel`, `page-about`, `page-special` |
| Иконка (icomoon) | `icon-ic-name` | `icon-ic-chevron-left`, `icon-ic-arrow`, `icon-dot` |
| Типографика | `f-h1`…`f-h5` | |

JS-хуки — через `data-*`, а не через классы: `data-prev`, `data-next`, `data-current`, `data-progress`, `data-anim="h"`, `data-openpopup`, `data-closepopup`, `data-popup`, `data-fancybox`.

Классы кнопок: `button` + `button-{filled-primary|filled-secondary|filled-accent|outlined|link|flat}`.

## 3. Структура секции (блока)

Любая секция страницы — `<section class="block ...">` → `.block--wrapper` (даёт горизонтальный `--container-padding`) → содержимое:

```jsx
<section className="block block_list -theme-accent">
  <div className="block--wrapper">
    <div className="block--head">...</div>      {/* Block_Head */}
    <div className="block--elements">...</div>  {/* список карточек */}
  </div>
</section>
```

Стандартные элементы блока: `block--head`, `block--link`, `block--selection`, `block--filter`, `block--elements`, `block--pagination`, `block--actions`, `block--content`, `block--image`.

Для новых секций использовать готовые обёртки, а не писать `<section>` заново:

```jsx
<Block title={<Block_Head title={'заголовок <br>в две строки'} />} className={'-theme-accent -centered content_book'}>
  ...
</Block>
```

- `Block` — `{ children, title, className, link, filter, pagination, selection, colorMode }`
- `Block_List` — то же + `slider`, `col`, `centered`, `id`; дети попадают в `.block--elements`
- `Block_Head` — `{ title, subtitle, caption, headingLevel = 2, action }`; `title` рендерится через `dangerouslySetInnerHTML`, поэтому `<br>` в строке допустим
- `Button` — `{ link, popup, closePopup, icon, icon_left, type = 'filled-primary', className, htmlType, ...attr }`; `icon` — строка класса иконки
- `Card` — `{ title, text, subhead, action, price, image, images, video, poster, link, popup, fancybox, labels, children, className }`

## 4. JSX-компоненты

### Именование

- Компоненты семейства block/ui — `Snake_Pascal`: `Block_Head`, `Block_List`, `Block_image_text`, `Block_banner`, `Card_room`, `Card_list`.
- Наборы демо-карточек — `All_card_<name>`: `All_card_room`, `All_card_galleries`.
- Custom-секции и обычные компоненты — PascalCase: `Book`, `InfoSlider`, `AboutMedia`, `Header`, `HeaderLogo`, `Footer`.
- Пропсы — camelCase (`headingLevel`, `colorMode`, `bgWrapper`), исторически встречается snake (`icon_left`) — новые пропсы писать camelCase.

### Шаблон компонента

```jsx
import clsx from 'clsx';
import { Block } from '../../../block/block.jsx';
import { Block_Head } from '../../../block/_ui/block--head/block--head.jsx';
import { Button } from '../../../_ui/button/button.jsx';

const items = [
  {
    title: 'Заголовок',
    image: '/assets/img/name/1.jpg',
    text: 'Текст карточки',
  },
];

export const NameSection = ({ className, reversed = false }) => {
  return (
    <Block
      title={<Block_Head title={'Заголовок секции'} />}
      className={clsx('content_name', className, reversed && 'content_name-reversed')}
    >
      <div class="name">
        {items.map((item) => (
          <div class="name--item" key={item.image}>
            <img src={item.image} alt="" loading="lazy" />
            <p class="name--item_text">{item.text}</p>
          </div>
        ))}
      </div>
    </Block>
  );
};
```

Правила:

- `export const Name = (props) => { return (...) }` — именованный экспорт стрелочной функции. `export default function` — только для страниц, лейаутов и `BaseHtml`.
- Импорты относительные с расширением `.jsx` / `.js`. Порядок: `clsx` → block → `_ui` → прочие компоненты.
- Кавычки в JSX-файлах — одинарные; строковые пропсы чаще в фигурных скобках: `type={'filled-accent'}`, `className={'-theme-accent'}`.
- Атрибут классов: допустимы и `class`, и `className` (Preact). Во внутренней разметке компонента предпочтительно `class`, в пропсах компонентов — `className`.
- Условные классы — только через `clsx`: `clsx('block', className, slider && 'block_list-slider')`.
- Условный рендер — через `&&`, **не** `? ... : null`:

```jsx
{subtitle && (
  <div className="block--head_subtitle">
    <p>{subtitle}</p>
  </div>
)}
```

- Статичные данные (массивы карточек, списков) — константами над компонентом в camelCase: `const pages = [...]`, `const roomList = [...]`. Контент с разметкой — функция `copy: () => (<>...</>)`.
- Мелкие подкомпоненты в том же файле: `const CardActions = () => (...)`.
- Карты (`map`) — `key` из уникального поля (`item.image`, `card.title.join('-')`), не из индекса, если есть альтернатива.
- Картинки: `alt=""`, `loading="lazy"`; видео: `playsinline loop muted` + `poster`.
- Кнопки-иконки без текста — с `aria-label` на русском; декоративные иконки — `aria-hidden="true"`.
- Пути к ассетам — абсолютные `/assets/img/...`.
- Тексты контента — на русском, кнопки строчными: `забронировать`, `подробнее` (uppercase делает CSS).
- Сложные пропсы JSDoc описываются как в `button.jsx` (`@param {...} [props.name]`).

### Страница

```jsx
import { metaPages } from '../shared/meta-pages.js';
import HeroLayoutWithBreadcrumbs from '../layouts/HeroLayoutWithBreadcrumbs.jsx';
import { Block_Head } from '../components/block/_ui/block--head/block--head.jsx';

export default function About() {
  return (
    <HeroLayoutWithBreadcrumbs meta={metaPages.about} className={'page-about'}>
      ...секции
    </HeroLayoutWithBreadcrumbs>
  );
}
```

Класс страницы `page-*` передаётся в лейаут через `className` и попадает на `<body>`. Обязательно сохранять `page-main`, `page-main-hotel`, `page-about`, `page-special`.

## 5. Sass

Indented syntax (`.sass`), отступ 2 пробела, без `;` и `{}`. Вложенность через `&--element`, `&_sub`, `&.-modifier`, `&.is_active`.

```sass
.content_name
  margin: 0
  .block--head
    margin-bottom: var(--g-vertical-list)

.name
  display: flex
  flex-direction: column
  gap: var(--g-s)
  @media (max-width: 768px)
    gap: var(--g-12)

  &--item
    position: relative
    display: flex
    border-radius: var(--border-corner)
    overflow: hidden
    &_text
      font-size: var(--fs-caption-2)
      line-height: 1.5
      color: var(--text-secondary)
    &.is_active
      color: var(--text-accent-heavy)
    &.-right
      margin-left: auto

  &--controls
    .button
      --button-bg-color: var(--btn-bg-primary-rest)
```

Правила:

- Корень файла — главный класс компонента; обёртка секции `content_*` описывается отдельным корневым правилом сверху.
- Порядок свойств: позиционирование (`position`, `z-index`, `inset/top/left`) → размеры (`width`, `height`, `aspect-ratio`, `max-width`) → отступы → `display`/flex/grid → оформление (фон, цвет, шрифт) → `transition`/`cursor`.
- `@media` пишется **внутри** правила, сразу под свойствами, которые переопределяет.
- Брейкпоинты: мобилка `@media (max-width: 768px)`, десктоп `@media (min-width: 769px)`, планшет `(min-width: 769px) and (max-width: 1024px)`, маленькая мобилка `(max-width: 475px)`. Подход — mobile-first, десктоп через `min-width: 769px`.
- Только CSS-переменные из токенов, без хардкода цветов (кроме уникального декора):
  - цвета: `--bg-page`, `--bg-primary`, `--surface-*`, `--text-primary|secondary|tertiary`, `--text-accent-heavy`, `--line-*`, `--btn-bg-*`, `--btn-text-*`
  - отступы: `--container-padding`, `--g-8|12|16`, `--g-xxxs|xxs|s|m|l|xl|xxl`, `--g-block-margin`, `--g-vertical-list`, `--g-container-vertical`
  - типографика: `--ff-title`, `--ff-default`, `--fs-display-*`, `--fs-heading-1..5`, `--fs-body-1..3`, `--fs-caption-2`
  - прочее: `--border-corner`, `--border-corner-button`, `--transition`, `--headerHeight`, `--vh`
- Резиновые значения — формулой: `clamp(16px, calc(16px + (32 - 16) * ((100vw - 992px) / (1440 - 992))), 32px)`.
- Компоненты кастомизируются переопределением их CSS-переменных (`--button-bg-color`, `--button-color`), а не перебиванием свойств.
- Контекст (страница/попап/блок) задаётся переменными `--cascade-context-*`, `--button-context-*` в `utils/context.sass`.
- Hover/focus/disabled — селекторами: `&:hover, &:focus, &:active`, `&[disabled], &.is_disabled`.
- Скрытие по устройствам — утилиты `-desk`, `-mob`, `hidden`.
- Стили, зависящие от страницы, — в `utils/page.sass` под `.page-*`.
- Новые цвета/токены — только в `utils/colors/*.sass` 

## 6. JavaScript

Ванильный ES-модуль, который выполняется сразу при импорте в `main.js`. Глобальные `gsap`, `Swiper`, `PopupManager`, `Fancybox` используются напрямую.

### Шаблон компонента с несколькими экземплярами

```js
const DURATION = 0.4;
const EASE_OUT = 'power3.out';

function initName(root) {
  if (root.dataset.ready === 'true') return;
  root.dataset.ready = 'true';

  const items = [...root.querySelectorAll('.name--item')];
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  let current = 0;

  if (items.length < 2) return;

  function go(index) {
    current = (index + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle('is_active', i === current));
  }

  prevBtn?.addEventListener('click', () => go(current - 1));
  nextBtn?.addEventListener('click', () => go(current + 1));
}

document.querySelectorAll('.name').forEach(initName);
```

### Шаблон компонента с одним экземпляром

```js
const infoClip = document.querySelector('.info-clip');

if (infoClip) {
  const blockClip = infoClip.querySelector('.block-clip');
  ...
}
```

Правила:

- Константы конфигурации — `UPPER_CASE` вверху файла (`DUR_S`, `EASE_IN_OUT`, `REDUCED_QUERY`).
- Функции инициализации: `initName(root)` / `activateNameSlider(block)`, запуск через `document.querySelectorAll('.name').forEach(...)`.
- Защита от повторного запуска — `root.dataset.ready`.
- Ранние `return` вместо вложенных `if`.
- Элементы ищутся внутри `root`, не по всему документу. Поиск по `data-*` для хуков, по классам `name--element` для структуры.
- Состояния переключаются через `classList.toggle('is_active', condition)`.
- Брейкпоинты в JS: `window.matchMedia('(max-width: 768px)')` / `'(min-width: 769px)'`, подписка на `change`.
- Учитывать `prefers-reduced-motion`, `document.hidden` (`visibilitychange`), ресайз с debounce через `setTimeout`.
- Ждать шрифты перед замерами/SplitText: `document.fonts?.ready.then(boot)`.
- Попапы: `PopupManager.open('popup_id')` / `PopupManager.close('popup_id')`, в разметке `data-openpopup="popup_id"`.
- Опциональная цепочка `?.` для необязательных элементов.

## 7. Форматирование

- Отступы: 2 пробела в `.jsx`, `.sass`, `.js` компонентов (по `.editorconfig`); лейауты/шаблоны исторически на табах — сохранять стиль редактируемого файла.
- Кавычки: в компонентах — одинарные; в `button.jsx`, лейаутах, `accordion.js` — двойные. Сохранять стиль файла, в новых файлах — одинарные.
- Точки с запятой ставятся.
- Длина строки до 200 символов (biome), длинные JSX-атрибуты допустимо оставлять в одну строку.
- Проверка: `npm run check` (biome). Не запускать dev-сервер (`npm start`) без запроса.
- Комментарии — короткие, на русском или английском, отделяют секции (`/* Buttons */`, `// ui`, `// content`). Неиспользуемые импорты в `main.js`/`main.sass` оставлять закомментированными, а не удалять.

## 8. Чек-лист перед завершением

- [ ] Папка компонента: `name.jsx` (или `name-comp.jsx`) + `name.sass` + `name.js` при необходимости
- [ ] Sass подключён в `main.sass`, JS — в `main.js`
- [ ] Классы по схеме `block--element_sub`, модификаторы `-mod` / `block-mod`, состояния `is_*`
- [ ] Секция обёрнута в `Block` / `Block_List` с `Block_Head`
- [ ] Условный рендер через `&&`, классы через `clsx`
- [ ] Только токены `var(--...)`, брейкпоинты 768/769
- [ ] JS-хуки через `data-*`, без импорта глобальных библиотек
