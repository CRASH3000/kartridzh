import { stat } from 'node:fs/promises';
import Ajv from 'ajv';
import { normalizeName } from '../src/data/normalize-name.ts';
import { listConsoleFolders, projectFile, readJson } from './content.mjs';

const ajv = new Ajv({ allErrors: true });
const validateConsole = ajv.compile(await readJson('content/schemas/console.schema.json'));
const validateGames = ajv.compile(await readJson('content/schemas/games.schema.json'));

async function validateFile(path, validate) {
  const data = await readJson(path);
  if (!validate(data)) {
    const details = validate.errors.map(error => `  ${error.instancePath || '/'} ${error.message}`).join('\n');
    throw new Error(`${path}\n${details}`);
  }
  return data;
}

async function checkContent() {
  const folders = await listConsoleFolders();
  const settings = await readJson('content/site.json');
  if (!folders.some(item => item.id === settings.featuredConsole)) {
    throw new Error('content/site.json — featuredConsole должен совпадать с именем папки приставки.');
  }

  const searchNames = new Map();
  let totalGames = 0;
  for (const { id, folder } of folders) {
    const dossier = await validateFile(folder + 'console.json', validateConsole);
    const ranking = await validateFile(folder + 'games.json', validateGames);

    const photoPath = folder + dossier.image.file;
    const photo = await stat(projectFile(photoPath)).catch(() => undefined);
    if (!photo?.isFile()) throw new Error(`${photoPath} — добавьте фото или исправьте имя в console.json.`);

    const date = new Date(dossier.release.date);
    if (!Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== dossier.release.date) {
      throw new Error(`${folder}console.json — укажите существующую дату выхода в поле release.date.`);
    }

    for (const row of dossier.revisions.rows) {
      if (row.values.length !== dossier.revisions.models.length) {
        throw new Error(`${folder}console.json — добавьте по одному значению на модель в строке «${row.feature}».`);
      }
    }

    for (const title of [id, dossier.name, ...dossier.aliases]) {
      const key = normalizeName(title);
      const existing = searchNames.get(key);
      if (existing && existing !== id) {
        throw new Error(`Поисковое имя «${title}» используется в папках ${existing} и ${id}.`);
      }
      searchNames.set(key, id);
    }

    const uniqueGames = new Set(ranking.games.map(game => game.title.normalize('NFKC').toLocaleLowerCase('ru').trim()));
    if (uniqueGames.size !== ranking.games.length) {
      throw new Error(`${folder}games.json — удалите повторяющиеся игры.`);
    }
    if (ranking.games.some(game => game.score > ranking.source.scale)) {
      throw new Error(`${folder}games.json — оценка игры превышает source.scale.`);
    }
    totalGames += ranking.games.length;
  }
  console.log(`Проверено содержимое. Приставки: ${folders.length}. Игры: ${totalGames}.`);
}

try {
  await checkContent();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
