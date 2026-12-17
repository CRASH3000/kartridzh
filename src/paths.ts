export const homePath = import.meta.env.BASE_URL;
export const catalogPath = homePath + 'catalog/';

export function consolePath(id: string) {
  return `${homePath}console/${id}/`;
}

export function currentPath() {
  const relativePath = window.location.pathname.slice(homePath.length);
  return relativePath.replace(/\/+$/, '');
}
