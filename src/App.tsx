import { useState } from 'react';
import { ThemeProvider, type Theme } from 'kartridzh-ui';
import { SiteHeader } from './components/SiteHeader.js';
import { consoles } from './data/consoles.js';
import { Catalog } from './pages/Catalog.js';
import { ConsolePage } from './pages/ConsolePage.js';
import { Home } from './pages/Home.js';
import { catalogPath, currentPath, homePath } from './paths.js';

const themeKey = 'kartridzh-theme';

function readTheme(): Theme {
  try {
    return localStorage.getItem(themeKey) === 'ink' ? 'ink' : 'paper';
  } catch {
    return 'paper';
  }
}

export function App() {
  const [theme, setTheme] = useState(readTheme);
  const path = currentPath();
  const console = consoles.find(item => path === `console/${item.id}`);
  const page = path === '' ? 'home' : path === 'catalog' ? 'catalog' : console ? 'console' : 'not-found';

  function changeTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }

  return (
    <ThemeProvider className="site" theme={theme} onThemeChange={changeTheme}>
      <a className="skip-link" href="#content">Перейти к содержанию</a>
      <SiteHeader page={page} />
      {page === 'home' && <Home />}
      {page === 'catalog' && <Catalog />}
      {console && <ConsolePage console={console} />}
      {page === 'not-found' && (
        <main className="page-width missing-page" id="content">
          <h1 className="display-title">Страница не найдена</h1>
          <a className="arrow-link" href={catalogPath}>Открыть каталог приставок <span aria-hidden="true">↗</span></a>
        </main>
      )}
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a href={homePath} className="footer-title">Картридж</a>
          <span>Независимый архив игровых приставок</span>
          <a href="https://kartridzh-ui.vercel.app/?path=/story/kartridzh-overview--spread">UI‑kit проекта <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </ThemeProvider>
  );
}
