export type ConsoleType = 'home' | 'handheld' | 'hybrid';

export interface Source {
  label: string;
  href: string;
}

export interface ConsoleDocument {
  name: string;
  brand: string;
  type: ConsoleType;
  aliases: string[];
  release: { date: string; region: string };
  period: string;
  image: { file: string; alt: string; author: string; source: string; license: string };
  introduction: string;
  history: string;
  specifications: { name: string; value: string }[];
  revisions: {
    title: string;
    note: string;
    models: string[];
    rows: { feature: string; values: string[] }[];
  };
  sources: Source[];
}

export interface GamesDocument {
  source: { name: string; url: string; scale: number; note: string };
  games: { title: string; year: number; genre: string; score: number; description: string }[];
}

export interface Console extends ConsoleDocument {
  id: string;
  imageUrl: string;
  ranking: GamesDocument;
}
