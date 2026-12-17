import settings from '../../content/site.json';
import { normalizeName } from './normalize-name.js';
import type { Console, ConsoleDocument, ConsoleType, GamesDocument } from './types.js';

const consoleFiles = import.meta.glob<ConsoleDocument>('../../content/consoles/*/console.json', {
  import: 'default',
  eager: true,
});
const gameFiles = import.meta.glob<GamesDocument>('../../content/consoles/*/games.json', {
  import: 'default',
  eager: true,
});
const photos = import.meta.glob<string>('../../content/consoles/*/*.{avif,jpeg,jpg,png,webp}', {
  import: 'default',
  eager: true,
  query: '?url',
});

export const consoleTypes: Record<ConsoleType, { title: string; filter: string }> = {
  home: { title: 'Стационарная', filter: 'Стационарные' },
  handheld: { title: 'Портативная', filter: 'Портативные' },
  hybrid: { title: 'Гибридная', filter: 'Гибридные' },
};

export const consoles: Console[] = Object.entries(consoleFiles).map(([file, dossier]) => {
  const folder = file.slice(0, -'console.json'.length);
  return {
    ...dossier,
    id: folder.split('/').at(-2)!,
    imageUrl: photos[folder + dossier.image.file],
    ranking: gameFiles[folder + 'games.json'],
  };
}).sort((first, second) => first.release.date.localeCompare(second.release.date));

export const coverConsole = consoles.find(console => console.id === settings.featuredConsole) ?? consoles[0];

const releaseDateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatReleaseDate(date: string) {
  return releaseDateFormat.format(new Date(date));
}

export function searchConsole(query: string) {
  const name = normalizeName(query);
  if (!name) return undefined;
  return consoles.find(console =>
    [console.name, console.id, ...console.aliases].some(alias => normalizeName(alias) === name),
  );
}
