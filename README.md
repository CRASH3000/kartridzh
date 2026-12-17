# Картридж

**Архив игровых приставок в духе старых игровых журналов.** Найди знакомую консоль, сравни её ревизии и выбери, во что сыграть.

[Открыть сайт](https://kartridzh.vercel.app/) · [Перейти в каталог](https://kartridzh.vercel.app/catalog/) · [Storybook](https://kartridzh-ui.vercel.app/?path=/story/kartridzh-overview--spread)

[![Главная страница «Картриджа» с поиском и фотографией PSP](docs/screenshots/home.jpg)](https://kartridzh.vercel.app/)

## Что в каталоге

Сейчас в архиве Nintendo 64, Game Boy Color, PSP и Nintendo Switch. Поиск понимает полные названия и сокращения вроде `N64` и `GBC`. В каталоге можно отфильтровать стационарные, портативные и гибридные приставки.

У каждой консоли есть страница с фотографией, датой выхода, характеристиками и таблицей ревизий. Там же — 20 игр с короткими рецензиями. Оценки взяты из Metacritic, а для Game Boy Color — из Nintendo Life. Ссылка на рейтинг есть в каждой подборке.

[![Каталог с фильтрами и карточками четырёх приставок](docs/screenshots/catalog.jpg)](https://kartridzh.vercel.app/catalog/)

## Запуск

Понадобятся Git и Node.js 24. Выполни команды в терминале.

```sh
git clone https://github.com/CRASH3000/kartridzh.git
cd kartridzh
npm ci
npm run dev
```

Открой адрес из терминала. Обычно это [localhost:5173](http://localhost:5173/). Для проверки готовой сборки есть `npm run build` и `npm run preview`.

## Как обновить каталог

У каждой приставки своя папка в [`content/consoles/`](content/consoles/). В `console.json` лежат тексты и характеристики, в `games.json` — игры, а фото хранится рядом. Чтобы добавить консоль, скопируй [папку-шаблон](content/templates/console/) и заполни её. Сайт сам добавит карточку в каталог, включит название в поиск и соберёт страницу.

VS Code подсказывает, как заполнить поля. Команда `npm run check` проверяет данные и показывает, в каком файле ошибка. [Инструкция по редактированию контента](content/README.md)

## Как собран сайт

Лендинг написан на React и TypeScript. Все восемь компонентов, стили и темы приходят из [`kartridzh-ui@0.1.1`](https://github.com/CRASH3000/kartridzh-ui/releases/tag/v0.1.1), установленного как npm-зависимость.

| Где | Компоненты UI‑kit |
| --- | --- |
| Шапка сайта | Navigation, Switch |
| Поиск | TextField, Button с меняющимся символом контроллера |
| Каталог | Tabs, MediaCard |
| Страница приставки | Accordion, ComparisonTable, MediaCard |

Шаблоны страниц лежат в [`src/pages/`](src/pages/), общая шапка — в [`src/components/`](src/components/), а проверка данных и сборка прямых ссылок — в [`scripts/`](scripts/).

Проект сделан для курса по дизайн-системам. Композиция, состояния, темы и подключение готового пакета опираются на вебинары 3–4, 7 и 12. [Палитра Сандзо Вады](https://colorcombinations.org/palettes/wada-032-ochraceous-salmon-night-green/) · [Фотографии и лицензии](content/README.md#фотографии)

## Публикация

GitHub Actions проверяет данные и собирает сайт на изменениях в `main` и в pull requests. Vercel берёт параметры сборки из `vercel.json`. Чтобы опубликовать изменения из связанной папки проекта, выполни `vercel deploy --prod`.
