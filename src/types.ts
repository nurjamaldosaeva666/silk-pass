export type Locale = 'uz' | 'ru' | 'en';
export type Localized = Record<Locale, string>;

export type Region =
  | 'tashkent'
  | 'samarkand'
  | 'bukhara'
  | 'khorezm'
  | 'karakalpakstan'
  | 'kashkadarya'
  | 'transnational';

export type UnescoLabel = 'world-heritage-list' | 'tentative-list' | 'not-verified';

export interface Source {
  id: string;
  title: string;
  publisherOrAuthor: string;
  sourceClass: string;
  url: string;
  accessedAt: string;
}

export interface Place {
  id: string;
  slug: string;
  region: Region;
  category: string;
  name: Localized;
  summary: Localized;
  dates: Localized;
  dateConfidence: string;
  unesco: UnescoLabel;
  inDanger: boolean;
  singleSource: boolean;
  lastVerifiedAt: string;
  sources: Source[];
}

export interface PlaceImage {
  file: string;
  author: string;
  license: string;
  sourceUrl: string;
}
