import { useRef, useState, type FormEvent } from 'react';
import { Button, TextField } from 'kartridzh-ui';
import { coverConsole, searchConsole } from '../data/consoles.js';
import { catalogPath, consolePath } from '../paths.js';
import styles from './Home.module.css';

export function Home() {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const searchField = useRef<HTMLInputElement>(null);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = searchConsole(query);
    if (result) {
      window.location.assign(consolePath(result.id));
      return;
    }
    setError(query.trim()
      ? 'Приставка не найдена. Проверьте название или откройте весь каталог.'
      : 'Введите название приставки, например PSP.');
    searchField.current?.focus();
  }

  return (
    <main className={`page-width ${styles.main}`} id="content">
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.copy}>
          <p className="eyebrow"><span className="ink-dot" aria-hidden="true" /> Архив игровых приставок</p>
          <h1 className={styles.title} id="home-title">Найди свою<br /><em>приставку.</em></h1>
          <form className={styles.search} onSubmit={submitSearch} role="search" aria-label="Поиск приставки">
            <TextField
              ref={searchField}
              label="Название консоли"
              name="console"
              type="search"
              placeholder="Например, PSP или Nintendo 64"
              size="lg"
              autoComplete="off"
              value={query}
              error={error}
              onChange={event => {
                setQuery(event.currentTarget.value);
                setError('');
              }}
            />
            <Button className={styles.submit} type="submit" size="lg" controller>Найти</Button>
          </form>
          <a className={`arrow-link ${styles.catalogLink}`} href={catalogPath}>
            Показать весь каталог <span aria-hidden="true">↗</span>
          </a>
        </div>

        <figure className={styles.cover}>
          <div className={styles.coverArt}>
            <span className={styles.halftone} aria-hidden="true" />
            <img className={styles.device} src={coverConsole.imageUrl} alt={coverConsole.image.alt} fetchPriority="high" />
          </div>
          <figcaption className={styles.caption}>
            <div>
              <span className="eyebrow">На обложке</span>
              <strong>{coverConsole.name}</strong>
            </div>
            <time dateTime={coverConsole.release.date}>{coverConsole.release.date.slice(0, 4)}</time>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
