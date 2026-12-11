import { describe, expect, it } from 'vitest';
import { attractions } from './geo';
import { REGION_ORDER, regionOfSpot, spotsByRegion } from './regions';

describe('regions', () => {
  it('每个景区都能通过 prefectureCode 归入 nihonmap 的地方区分', () => {
    for (const a of attractions) {
      expect(REGION_ORDER).toContain(regionOfSpot(a));
    }
  });

  it('分区覆盖全部景区，且各分区数量与需求求一致', () => {
    const byRegion = spotsByRegion();
    const total = [...byRegion.values()].reduce((n, arr) => n + arr.length, 0);
    expect(total).toBe(attractions.length);
    expect(byRegion.get('北海道')).toHaveLength(3);
    expect(byRegion.get('東北')).toHaveLength(5);
    expect(byRegion.get('関東')).toHaveLength(3);
    expect(byRegion.get('中部')).toHaveLength(5);
    expect(byRegion.get('近畿')).toHaveLength(5);
    expect(byRegion.get('中国')).toHaveLength(2);
    expect(byRegion.get('四国')).toHaveLength(1);
    expect(byRegion.get('九州・沖縄')).toHaveLength(7);
  });
});
