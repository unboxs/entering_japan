import { describe, expect, it } from 'vitest';
import { UI, LOCALES_ORDER, LANG_SELECT_LABEL, DETAIL_BTN_I18N } from './dict';
import { attractions } from '../lib/geo';
import { localizedDescription } from '../data/types';
import type { Locale } from '../data/types';
import { REGION_ORDER } from '../lib/regions';
import { localizedRegionIntro } from '../lib/regionIntro';

/* Suggestion 11（部分）：i18n 覆盖率检查 */
describe('i18n coverage', () => {
  it('每个语言都提供完整的 UIStrings 键集合', () => {
    const base = Object.keys(UI.zh).sort();
    expect(base.length).toBeGreaterThan(0);
    for (const loc of LOCALES_ORDER) {
      expect(Object.keys(UI[loc]).sort()).toEqual(base);
    }
  });

  it('每个语言都提供 langSelectLabel 与 detailBtn 文案', () => {
    for (const loc of LOCALES_ORDER) {
      expect((LANG_SELECT_LABEL[loc] ?? '').trim().length).toBeGreaterThan(0);
      expect((DETAIL_BTN_I18N[loc] ?? '').trim().length).toBeGreaterThan(0);
    }
  });

  it('regions-i18n 覆盖所有语言的所有分区', () => {
    expect(REGION_ORDER.length).toBeGreaterThan(0);
    for (const loc of LOCALES_ORDER) {
      for (const region of REGION_ORDER) {
        const intro = localizedRegionIntro(region, loc);
        expect(typeof intro).toBe('string');
        expect(intro.trim().length).toBeGreaterThan(0);
        if (loc !== 'zh') {
          // 若缺失翻译而回退到中文原文，此处会失败
          expect(intro).not.toBe(localizedRegionIntro(region, 'zh'));
        }
      }
    }
  });

  it('attractions-i18n：每个景区在 de/fr/es/pt/it/ar/ko/ru/th 下都有描述', () => {
    const locales: Locale[] = ['de', 'fr', 'es', 'pt', 'it', 'ar', 'ko', 'ru', 'th'];
    expect(attractions.length).toBeGreaterThan(0);
    for (const spot of attractions) {
      for (const loc of locales) {
        const desc = localizedDescription(spot, loc);
        expect(typeof desc).toBe('string');
        expect(desc.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
