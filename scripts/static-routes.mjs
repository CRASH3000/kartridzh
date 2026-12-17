import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { listConsoleFolders, projectFile, readJson } from './content.mjs';

const dist = projectFile('dist/');
const shell = await readFile(new URL('index.html', dist), 'utf8');
const consoles = await listConsoleFolders();
const consolePages = await Promise.all(consoles.map(async ({ id, folder }) => ({
  path: `console/${id}/index.html`,
  title: `${(await readJson(folder + 'console.json')).name} — Картридж`,
})));

const pages = [
  { path: 'catalog/index.html', title: 'Каталог приставок — Картридж' },
  { path: '404.html', title: 'Страница не найдена — Картридж' },
  ...consolePages,
];

await Promise.all(pages.map(async ({ path, title }) => {
  const page = new URL(path, dist);
  const titleText = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  await mkdir(new URL('.', page), { recursive: true });
  await writeFile(page, shell.replace(/<title>[^<]+<\/title>/, () => `<title>${titleText}</title>`));
}));
