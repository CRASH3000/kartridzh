export function normalizeName(value: string) {
  return value.normalize('NFKC').toLocaleLowerCase('ru').replace(/[^\p{L}\p{N}]+/gu, '');
}
