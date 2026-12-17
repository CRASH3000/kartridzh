import { readFile, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

export function projectFile(path) {
  return new URL(path, root);
}

export async function readJson(path) {
  try {
    return JSON.parse(await readFile(projectFile(path), 'utf8'));
  } catch (error) {
    throw new Error(`${path} — ${error.message}`, { cause: error });
  }
}

export async function listConsoleFolders() {
  const entries = await readdir(projectFile('content/consoles/'), { withFileTypes: true });
  const folders = entries.filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  if (folders.length === 0) throw new Error('В content/consoles нужна хотя бы одна папка приставки.');

  return folders.map(id => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
      throw new Error(`Название папки «${id}» должно состоять из маленьких латинских букв, цифр и дефисов.`);
    }
    return { id, folder: `content/consoles/${id}/` };
  });
}
