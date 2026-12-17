import { Navigation, Switch, useTheme } from 'kartridzh-ui';
import { catalogPath, homePath } from '../paths.js';

export function SiteHeader({ page }: { page: 'home' | 'catalog' | 'console' | 'not-found' }) {
  const { theme, setTheme } = useTheme();
  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <a className="wordmark" href={homePath}>
          <span className="wordmark-mark" aria-hidden="true" />
          <span>Картридж</span>
        </a>
        <Navigation
          className="site-nav"
          label="Разделы сайта"
          variant="quiet"
          items={[
            { href: homePath, label: 'Поиск', current: page === 'home' ? 'page' : undefined },
            { href: catalogPath, label: 'Каталог', current: page === 'catalog' ? 'page' : undefined },
          ]}
        />
        <Switch
          className="theme-switch"
          label="Тёмная тема"
          size="sm"
          variant="outline"
          checked={theme === 'ink'}
          onChange={event => setTheme(event.currentTarget.checked ? 'ink' : 'paper')}
        />
      </div>
    </header>
  );
}
