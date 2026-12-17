# Картридж

Интерактивный архив игровых приставок в оформлении старого игрового журнала. Здесь можно найти консоль, сравнить её модели и выбрать игру из подборки. В первой версии есть Nintendo 64, Game Boy Color, PSP и Nintendo Switch.

[Лендинг на Vercel](https://kartridzh.vercel.app/) · [Storybook на Vercel](https://kartridzh-ui.vercel.app/?path=/story/kartridzh-overview--spread) · [Репозиторий UI-kit](https://github.com/CRASH3000/kartridzh-ui)

## Запуск в VS Code

Открой папку `kartridzh` в VS Code. Понадобится Node.js 24. В терминале редактора выполни команды.

```sh
npm ci
npm run dev
```

Перейди по адресу, который выведет терминал. Обычно это [localhost:5173](http://localhost:5173/). Для проверки перед публикацией запусти `npm run build`. После сборки команда `npm run preview` покажет готовую версию локально.

## Как обновить архив

**Начни с папки [`content/`](content/README.md).** У каждой приставки есть `console.json` с досье, `games.json` с подборкой и отдельное фото. Скопируй [папку-шаблон](content/templates/console/) для новой приставки. Поиск, каталог и страница собираются из этих данных автоматически. В VS Code схемы подсказывают, какие поля заполнить.

| Папка | Что в ней лежит |
| --- | --- |
| [`content/consoles/`](content/consoles/) | Досье, подборки и фотографии по приставкам |
| [`src/pages/`](src/pages/) | Общие шаблоны поиска, каталога и страницы приставки |
| [`src/components/`](src/components/) | Шапка сайта с навигацией и переключателем темы |
| [`scripts/`](scripts/) | Проверка содержимого и подготовка прямых ссылок при сборке |

## Как устроен интерфейс

Пакет [`kartridzh-ui@0.1.1`](https://github.com/CRASH3000/kartridzh-ui/releases/tag/v0.1.1) установлен через npm. Версия и адрес архива закреплены в `package-lock.json`. Лендинг использует типы, стили и темы из библиотеки.

| Маршрут | Компоненты библиотеки |
| --- | --- |
| Все страницы | Navigation и Switch |
| Главная | TextField и Button с меняющимся символом контроллера |
| Каталог | Tabs и MediaCard |
| Досье | Accordion, ComparisonTable и MediaCard |

Композиция страниц, управление состояниями, тема и подключение готового пакета опираются на вебинары 3–4, 7 и 12 из материалов курса. Источники сведений и оценок указаны в каждом досье. Палитра «Бумага» и «Чернила» наследуется из UI‑kit. [Сочетание № 32 Сандзо Вады](https://colorcombinations.org/palettes/wada-032-ochraceous-salmon-night-green/) · [Фотографии и лицензии](content/README.md#фотографии)

## Публикация

GitHub Actions проверяет данные и сборку при изменениях в `main` и pull request. Vercel использует настройки из `vercel.json`. Из связанного проекта можно выложить проверенные изменения через `vercel deploy --prod`.
