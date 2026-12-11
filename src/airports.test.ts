import { describe, expect, it } from 'vitest';
import { airports } from './lib/geo';

const REQUIRED = ['HND', 'NRT', 'KIX', 'ITM', 'CTS', 'FUK', 'NGO', 'OKA', 'KOJ', 'HIJ', 'SDJ'];

describe('airports data', () => {
  it('covers all required major airports', () => {
    const codes = airports.map((a) => a.iata);
    for (const iata of REQUIRED) {
      expect(codes).toContain(iata);
    }
  });

  it('has unique IATA codes', () => {
    const codes = airports.map((a) => a.iata);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('places every airport inside Japan bounds with a valid prefecture code', () => {
    for (const a of airports) {
      expect(a.latitude).toBeGreaterThan(24);
      expect(a.latitude).toBeLessThan(46);
      expect(a.longitude).toBeGreaterThan(123);
      expect(a.longitude).toBeLessThan(146);
      expect(a.prefectureCode).toBeGreaterThanOrEqual(1);
      expect(a.prefectureCode).toBeLessThanOrEqual(47);
      expect(a.name).toBeTruthy();
      expect(a.nameEn).toBeTruthy();
      expect(a.nameJa).toBeTruthy();
    }
  });
});
