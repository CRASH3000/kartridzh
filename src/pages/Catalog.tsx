import { MediaCard, Tabs } from 'kartridzh-ui';
import { consoles, consoleTypes } from '../data/consoles.js';
import type { ConsoleType } from '../data/types.js';
import { consolePath } from '../paths.js';
import styles from './Catalog.module.css';

const filters: { value: 'all' | ConsoleType; label: string }[] = [
  { value: 'all', label: 'Все' },
  ...Object.entries(consoleTypes).map(([type, { filter }]) => ({ value: type as ConsoleType, label: filter })),
];

export function Catalog() {
  return (
    <main className={`page-width ${styles.main}`} id="content">
      <section aria-labelledby="catalog-title">
        <div className={styles.heading}>
          <h1 className="display-title" id="catalog-title">Каталог</h1>
          <p>Выбери приставку, чтобы открыть её историю, ревизии и двадцать игр.</p>
        </div>
        <Tabs
          label="Тип игровой приставки"
          variant="folder"
          items={filters.map(({ value, label }) => {
            const visible = consoles.filter(console => value === 'all' || console.type === value);
            return {
              value,
              label,
              content: visible.length > 0 ? (
                <ul className={styles.cards} role="list">
                  {visible.map(console => (
                    <li key={console.id} className={styles.item}>
                      <MediaCard
                        className={styles.card}
                        data-console-type={console.type}
                        headingLevel={2}
                        title={console.name}
                        image={{ src: console.imageUrl, alt: console.image.alt, fit: 'contain' }}
                        eyebrow={`${console.release.date.slice(0, 4)} · ${consoleTypes[console.type].title}`}
                        description={console.introduction}
                        metadata={console.brand}
                        href={consolePath(console.id)}
                      />
                    </li>
                  ))}
                </ul>
              ) : <p className={styles.empty}>В этой категории пока нет приставок.</p>,
            };
          })}
        />
      </section>
    </main>
  );
}
