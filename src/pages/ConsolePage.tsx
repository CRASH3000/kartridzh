import { Accordion, ComparisonTable, MediaCard, Navigation } from 'kartridzh-ui';
import { consoleTypes, formatReleaseDate } from '../data/consoles.js';
import type { Console } from '../data/types.js';
import { catalogPath } from '../paths.js';
import styles from './ConsolePage.module.css';

export function ConsolePage({ console }: { console: Console }) {
  const columns = console.revisions.models.map((title, index) => ({ id: String(index), title }));
  const rows = console.revisions.rows.map(({ feature, values }, index) => ({
    id: String(index),
    title: feature,
    values: Object.fromEntries(columns.map((column, index) => [column.id, values[index]])),
  }));
  const { source, games } = console.ranking;

  return (
    <main id="content" className={`page-width ${styles.main}`}>
      <section aria-labelledby="console-title" className={styles.cover}>
        <div className={styles.copy}>
          <a href={catalogPath} className="arrow-link"><span aria-hidden="true">←</span> Весь каталог</a>
          <p className={`eyebrow ${styles.category}`}>{console.brand} / {consoleTypes[console.type].title}</p>
          <h1 className="display-title" id="console-title">{console.name}</h1>
          <p className={styles.introduction}>{console.introduction}</p>
          <dl className={styles.release}>
            <div>
              <dt>Первый выпуск</dt>
              <dd><time dateTime={console.release.date}>{formatReleaseDate(console.release.date)}</time> · {console.release.region}</dd>
            </div>
            <div>
              <dt>Годы выпуска</dt>
              <dd>{console.period}</dd>
            </div>
          </dl>
          <Navigation
            label="Оглавление досье"
            variant="strip"
            items={[
              { href: '#details', label: 'Характеристики' },
              { href: '#revisions', label: 'Ревизии' },
              { href: '#games', label: 'Топ игр' },
            ]}
          />
        </div>
        <figure className={styles.figure}>
          <div className={styles.photo}><img src={console.imageUrl} alt={console.image.alt} fetchPriority="high" /></div>
          <figcaption>Фото <a href={console.image.source}>{console.image.author}</a> · {console.image.license}</figcaption>
        </figure>
      </section>

      <section id="details" aria-labelledby="details-title" className={styles.section}>
        <h2 className="section-title" id="details-title">Досье приставки</h2>
        <Accordion defaultValue="history" variant="lined">
          <Accordion.Item value="history">
            <Accordion.Trigger>История</Accordion.Trigger>
            <Accordion.Panel>
              <p>{console.history}</p>
              <ul className={styles.sources} aria-label="Источники досье">
                {console.sources.map(source => <li key={source.href}><a href={source.href}>{source.label}</a></li>)}
              </ul>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="specifications">
            <Accordion.Trigger>Технические характеристики</Accordion.Trigger>
            <Accordion.Panel>
              <dl className={styles.specifications}>
                {console.specifications.map(({ name, value }) => (
                  <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <div className={styles.revisions} id="revisions">
          <h3>{console.revisions.title}</h3>
          <p>{console.revisions.note}</p>
          <ComparisonTable caption={`Сравнение моделей · ${console.name}`} columns={columns} rows={rows} />
        </div>
      </section>

      <section id="games" aria-labelledby="games-title" className={styles.section}>
        <div className={styles.gameHeading}>
          <h2 className="section-title" id="games-title">Во что поиграть</h2>
          <p>{source.note} <a href={source.url}>Открыть рейтинг {source.name} ↗</a></p>
        </div>
        <ol className={styles.games} role="list">
          {games.map((game, index) => (
            <li key={game.title} className={styles.game}>
              <MediaCard
                headingLevel={3}
                title={game.title}
                eyebrow={game.genre}
                description={game.description}
                metadata={String(game.year)}
                rank={index + 1}
                rating={{ score: game.score, outOf: source.scale, source: source.name }}
                variant="editorial"
              />
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
