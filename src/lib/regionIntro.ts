import regionsI18n from '../data/regions-i18n.json';
import type { Locale } from '../data/types';

export function localizedRegionIntro(region: string, locale: Locale): string {
  const entry = (regionsI18n as Record<string, Record<string, string>>)[region];
  return entry?.[locale] ?? entry?.en ?? entry?.zh ?? '';
}
