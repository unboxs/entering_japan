import { describe, expect, it } from 'vitest';
import { codeToCondition, demoWeather } from './weather';
import { latLonFromXY, spotXY, attractions } from './geo';
import { UI, CATEGORY_I18N, THEME_I18N } from '../i18n/dict';
import type { UIStrings } from '../i18n/dict';

describe('WMO 代码映射', () => {
  it('主要代码正确归类', () => {
    expect(codeToCondition(0)).toBe('clear');
    expect(codeToCondition(2)).toBe('partly');
    expect(codeToCondition(3)).toBe('cloudy');
    expect(codeToCondition(45)).toBe('fog');
    expect(codeToCondition(61)).toBe('rain');
    expect(codeToCondition(82)).toBe('rain');
    expect(codeToCondition(71)).toBe('snow');
    expect(codeToCondition(86)).toBe('snow');
    expect(codeToCondition(95)).toBe('thunder');
    expect(codeToCondition(999)).toBe('cloudy');
  });
});

describe('演示天气', () => {
  const a = attractions[0];
  it('同一天同一景区结果确定', () => {
    const d = new Date(2026, 0, 15);
    expect(demoWeather(a, d)).toEqual(demoWeather(a, d));
  });
  it('高纬冬季可能为雪、低纬夏季不为雪', () => {
    const sapporo = attractions.find((s) => s.id === 'sapporo')!;
    const naha = attractions.find((s) => s.id === 'naha')!;
    expect(demoWeather(naha, new Date(2026, 6, 1)).condition).not.toBe('snow');
    expect(['snow', 'rain', 'cloudy', 'partly', 'clear', 'thunder', 'fog']).toContain(
      demoWeather(sapporo, new Date(2026, 0, 1)).condition,
    );
  });
});

describe('逆投影', () => {
  it('latLonFromXY 与 spotXY 互逆', () => {
    for (const a of attractions) {
      const [x, y] = spotXY(a);
      const back = latLonFromXY(x, y);
      expect(Math.abs(back.latitude - a.latitude)).toBeLessThan(0.01);
      expect(Math.abs(back.longitude - a.longitude)).toBeLessThan(0.01);
    }
  });
});

describe('i18n 完整性', () => {
  it('三语 UI 键齐全且非空', () => {
    const keys = Object.keys(UI.zh) as (keyof UIStrings)[];
    for (const loc of ['en', 'ja'] as const) {
      for (const k of keys) expect(UI[loc][k], `${loc}.${k}`).toBeTruthy();
    }
  });
  it('所有景区有英/日描述与标签且数量对齐', () => {
    for (const a of attractions) {
      expect(a.descriptionEn, a.id).toBeTruthy();
      expect(a.descriptionJa, a.id).toBeTruthy();
      expect(a.tagsEn?.length, a.id).toBe(a.tags.length);
      expect(a.tagsJa?.length, a.id).toBe(a.tags.length);
    }
  });
  it('所有 category 与主题均有三语', () => {
    const cats = new Set(attractions.map((a) => a.category));
    for (const c of cats) {
      expect(CATEGORY_I18N[c], c).toBeTruthy();
      expect(CATEGORY_I18N[c].en).toBeTruthy();
      expect(CATEGORY_I18N[c].ja).toBeTruthy();
    }
    expect(THEME_I18N.scenic.en).toBeTruthy();
  });
});
